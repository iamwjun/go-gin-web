import type { UploadFile, UploadProps } from 'antd';
import type { UploadChangeParam } from 'antd/lib/upload';

import { ossUpload } from '@/services';
import { LoadingOutlined, UploadOutlined } from '@ant-design/icons';
import { useMutation } from '@umijs/max';
import { Button, Upload, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface ProUploadProps {
  value?: Record<string, any>;
  onChange?: (_val?: Record<string, any>) => void;
  name?: string;
}

export const ProUpload: React.FC<ProUploadProps> = ({
  value,
  onChange,
  name,
}) => {
  const [fileList, setFileList] = useState<any[]>([]);

  useEffect(() => {
    if (value) {
      setFileList([
        {
          uid: `${uuidv4()}-${value.name}`,
          name: value.fileName,
          status: 'done',
          url: value.fileUrl,
        },
      ]);
    }
  }, [value]);

  const analysis = useMutation({
    mutationKey: ['UploadFile'],
    mutationFn: ossUpload,
    onSuccess: (data, variables) => {
      if (data.code === 200) {
        onChange?.({
          fileName: variables.file.name,
          analyzing: false,
          ...data.data,
        });
      } else {
        onChange?.(undefined);
        console.error(new Error('上传失败'));
      }
    },
    onError: (err: string) => {
      onChange?.(undefined);
      console.error(err);
    },
  });

  const customRequest = async (options: any) => {
    onChange?.({
      fileName: options.file.name,
      analyzing: true,
    });
    setFileList([
      {
        uid: options.file.uid,
        name: options.file.name,
        status: 'done',
        url: value,
      },
    ]);

    analysis.mutateAsync(options, options.file.uid);
  };

  const handleChange: UploadProps['onChange'] = (
    info: UploadChangeParam<UploadFile>,
  ) => {
    const updatedList = info.fileList.map((f) => {
      if (f.status === 'done' && f.response?.bizData?.fileUrl && !f.url) {
        return {
          ...f,
          url: f.response.bizData.fileUrl,
        };
      }
      return f;
    });

    const nextFiles = updatedList
      .filter((f) => f.status === 'done' && f.url)
      .map((f) => f.url!);

    onChange?.(nextFiles);
  };

  const beforeUpload = (file: File) => {
    const isLt10M = file.size / 1024 / 1024 < 200;
    if (!isLt10M) {
      message.error('文件必须小于 200MB');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  return (
    <>
      <Upload
        name={name}
        customRequest={customRequest}
        fileList={fileList}
        onChange={handleChange}
        beforeUpload={beforeUpload}
      >
        <Button
          icon={analysis.isPending ? <LoadingOutlined /> : <UploadOutlined />}
        >
          本地上传
        </Button>
      </Upload>
    </>
  );
};
