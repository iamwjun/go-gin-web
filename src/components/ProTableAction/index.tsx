import type { ActionType } from '@ant-design/pro-components';
import { useMutation } from '@umijs/max';
import { App, Button, type ButtonProps, Popconfirm } from 'antd';

type AjaxFn<P = any, R = any> = {
  (params: P): Promise<R>;
  (params: P, options?: Record<string, any>): Promise<R>;
};

interface ProTableActionProps<P extends any, R> {
  ajaxFn: AjaxFn<P, R>;
  params: P;
  options?: Record<string, any>;
  tableRef?: React.MutableRefObject<ActionType | undefined>;
  confirm?: boolean;
  buttonText?: string;
  confirmText?: string;
  successText?: string;
  otherAction?: (res?: R) => void;
  buttonProps?: ButtonProps;
}

export function ProTableAction<P extends any, R extends any>({
  ajaxFn,
  params,
  options,
  tableRef,
  confirm = false,
  buttonText = '操作',
  confirmText = '确认要执行该操作吗？',
  successText = '操作成功',
  otherAction,
  buttonProps,
}: ProTableActionProps<P, R>) {
  const { message } = App.useApp();

  const { isPending, mutateAsync } = useMutation({
    mutationFn: (body: P) => (options ? ajaxFn(body, options) : ajaxFn(body)),
    onSuccess: (data: any) => {
      if (data.code === 200) {
        message.success(successText || data.msg || '操作成功');
        tableRef?.current?.reload();
        otherAction?.(data);
      } else {
        message.error(data.msg || '失败');
      }
    },
    onError: (err: string) => {
      message.error(err || '失败');
    },
  });

  const handleClick = () => mutateAsync(params);

  const btn = (
    <Button
      type="text"
      {...buttonProps}
      loading={isPending}
      onClick={!confirm ? handleClick : undefined}
    >
      {buttonText}
    </Button>
  );

  return confirm ? (
    <Popconfirm
      style={{ width: '100%' }}
      title={confirmText}
      onConfirm={handleClick}
    >
      {btn}
    </Popconfirm>
  ) : (
    btn
  );
}
