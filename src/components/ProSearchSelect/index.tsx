import {
  ProFormSelect,
  type ProFormSelectProps,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { Select } from 'antd';
import { get, unionBy } from 'lodash';

interface RequestConfig<T = any, K = any> {
  queryKey: string[];
  fn: (params: T) => Promise<K>;
  params?: T;
  searchKey?: string;
  path?: string;
  fieldNames?: {
    label?: string;
    value?: string;
  };
}

interface ProSearchSelectProps extends ProFormSelectProps {
  hasFormItem?: boolean;
  defaultOptions?: {
    label?: string;
    value?: string | number;
  }[];
  requestConfig: RequestConfig;
}

export const ProSearchSelect: React.FC<ProSearchSelectProps> = ({
  hasFormItem = true,
  defaultOptions,
  requestConfig,
  ...props
}) => {
  const { queryKey, fn, path = 'data.rows', fieldNames } = requestConfig;

  const { data: options } = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await fn({
        pageNum: 1,
        pageSize: 100,
        ...(requestConfig?.params || {}),
      });

      const pageOptions =
        res.code === 200
          ? (get(res, path) || []).map((item: { [x: string]: any }) => ({
              label: item[fieldNames?.label || 'name'],
              value: item[fieldNames?.value || 'id'],
            }))
          : [];

      return unionBy(defaultOptions || [], pageOptions, 'value');
    },
  });

  return hasFormItem ? (
    <ProFormSelect {...props} options={options} />
  ) : (
    <Select value={props.fieldProps?.value} onChange={props.fieldProps?.onChange} options={options} />
  );
};
