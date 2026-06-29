import React from 'react';
import { Result, Button } from 'antd';
import { history } from '@umijs/max';
import type { ResultProps } from 'antd';

interface ResultPageProps extends Omit<ResultProps, 'status'> {
  status: '403' | '404' | '405' | '500' | 'error' | 'info' | 'success' | 'warning';
  showBackButton?: boolean;
  backButtonText?: string;
  onBack?: () => void;
}

/**
 * 通用的 Result 页面组件
 * 用于展示各种状态页面（403、404、405、建设中等）
 */
export const ResultPage: React.FC<ResultPageProps> = ({
  status,
  title,
  subTitle,
  extra,
  showBackButton = true,
  backButtonText = '返回首页',
  onBack,
  ...restProps
}) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      history.push('/');
    }
  };

  // 默认的标题和副标题配置
  const defaultConfig: Record<
    string,
    { title?: string; subTitle?: string; resultStatus?: ResultProps['status'] }
  > = {
    '403': {
      title: '403',
      subTitle: '抱歉，您没有权限访问此页面。',
      resultStatus: '403',
    },
    '404': {
      title: '404',
      subTitle: '抱歉，您访问的页面不存在。',
      resultStatus: '404',
    },
    '405': {
      title: '405',
      subTitle: '抱歉，请求方法不被允许。',
      resultStatus: 'error',
    },
    '500': {
      title: '500',
      subTitle: '抱歉，服务器出错了。',
      resultStatus: '500',
    },
    error: {
      title: '错误',
      subTitle: '抱歉，发生了错误。',
      resultStatus: 'error',
    },
    info: {
      title: '提示',
      subTitle: '暂无相关信息。',
      resultStatus: 'info',
    },
    success: {
      title: '成功',
      subTitle: '操作成功完成。',
      resultStatus: 'success',
    },
    warning: {
      title: '警告',
      subTitle: '请注意相关提示。',
      resultStatus: 'warning',
    },
  };

  const config = defaultConfig[status] || {};

  const defaultExtra = showBackButton ? (
    <Button type="primary" onClick={handleBack}>
      {backButtonText}
    </Button>
  ) : null;

  return (
    <Result
      status={config.resultStatus || (status as ResultProps['status'])}
      title={title || config.title}
      subTitle={subTitle || config.subTitle}
      extra={extra !== undefined ? extra : defaultExtra}
      {...restProps}
    />
  );
};