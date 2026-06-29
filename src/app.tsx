import { Footer } from '@/components';
import { queryUserInfo } from '@/services';
import { redirectToLogin } from '@/utils/util';
import { LogoutOutlined } from '@ant-design/icons';
import type { RequestConfig, RunTimeLayoutConfig } from '@umijs/max';
import { createGlobalStyle, history } from '@umijs/max';
import { App, ConfigProvider, message, Tooltip } from 'antd';
import theme from 'antd/es/theme';
import { industrialTheme } from './theme/industrialTheme';

export const styledComponents = {
  GlobalStyle: createGlobalStyle`
    .ant-pro-layout-content {
      min-height: calc(100vh - 88px);
    }

    .ant-pro-global-footer {
      margin-block-start: 36px;
      margin-block-end: 36px;
    }

    .ant-pro-page-container-children-container {
      padding-block-end: 0px;
    }

    /* ProLayout Sider 样式覆盖 */
    .ant-pro-layout .ant-layout-sider {
      background: #1F1B2D;
    }

    .ant-pro-layout .ant-layout-sider-children {
      background: #1F1B2D;
    }

    /* ProLayout Header 样式覆盖 */
    .ant-pro-layout .ant-layout-header {
      background: #1F1B2D;
    }

    /* Menu 菜单文字颜色覆盖 */
    .ant-pro-layout .ant-menu {
      color: #FFFFFF;
    }

    .ant-pro-layout .ant-menu-item {
      color: #FFFFFF;
    }

    .ant-pro-layout .ant-menu-item-selected {
      color: #FFFFFF;
    }

    .ant-pro-layout .ant-menu-item-selected > .ant-menu-title-content {
      color: #FFFFFF;
    }

    .ant-pro-layout .ant-menu-submenu-title {
      color: #FFFFFF;
    }

    .ant-pro-layout .ant-menu-submenu-selected > .ant-menu-submenu-title {
      color: #8D5EF9;
    }

    .ant-pro-layout .ant-pro-sider .ant-menu .ant-menu-item:not(.ant-menu-item-selected):hover {
      color: #8D5EF9;
    }

    .ant-pro-form-login-container {
      padding-inline: 0;
    }

    .ant-pro-layout .ant-pro-sider-actions-avatar:hover {
      background-color: transparent;
      border-color: #8D5EF9;
    }

    .ant-pro-layout .ant-pro-sider-actions {
      justify-content: center;
    }
  `,
};

// 运行时配置
const loginPath = '/login';

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  currentUser?: API.CurrentUser;
  loading?: boolean;
  fetchUserInfo?: () => Promise<API.CurrentUser | undefined>;
}> {
  const fetchUserInfo = async () => {
    try {
      const msg = await queryUserInfo({
        skipErrorHandler: true,
      });
      return msg.data;
    } catch (_error) {
      history.push(loginPath);
    }
    return undefined;
  };
  // 如果不是登录页面，执行
  const { location } = history;
  if (
    ![loginPath, '/user/register', '/user/register-result'].includes(
      location.pathname,
    )
  ) {
    const currentUser = await fetchUserInfo();
    return {
      fetchUserInfo,
      currentUser,
    };
  }
  return {
    fetchUserInfo,
  };
}

export const request: RequestConfig = {
  timeout: 50 * 60 * 1000,
  withCredentials: true,
  requestInterceptors: [
    (url, options) => {
      const token = sessionStorage.getItem('freud-token');
      const headers = Object.assign({}, options.headers, {
        Authorization: `Bearer ${token}`,
        clientId: 'datagov-web',
      });

      return {
        url: `${process.env.API_BASE_URL}${url}`,
        options: { ...options, headers },
      };
    },
  ],
  responseInterceptors: [
    (response) => {
      const { config, data } = response;
      if (data && typeof data === 'object' && 'code' in data) {
        const errorData = data as any;
        if (errorData.code !== undefined && errorData.code !== 200 && !(config as any)?.skipErrorHandler) {
          const errorMessage = errorData.msg || errorData.message || '请求失败';
          message.error(errorMessage);
        }
        if (errorData.code === 401) {
          sessionStorage.removeItem('freud-token');
          redirectToLogin();
        }
      }
      return response;
    },
  ],
  errorConfig: {
    errorHandler: (error: any) => {
      // 处理HTTP错误
      if (error.response) {
        const { status, statusText } = error.response;
        const errorMsg = `请求错误 ${status}: ${statusText}`;
        message.error(errorMsg);
      } else if (error.request) {
        message.error('网络错误,请检查网络连接');
      } else {
        message.error(error.message || '未知错误');
      }
      throw error;
    },
  },
};

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({}) => {
  return {
    logo: '/favicon.svg',
    childrenRender: (children) => {
      return <App>{children}</App>;
    },
    footerRender: () => <Footer />,
    avatarProps: {
      src: <LogoutOutlined />,
      size: 18,
      alt: '退出登录',
      render: (_props, defaultDom) => {
        return (
          <Tooltip title="退出登录">
            <div
              onClick={() => {
                sessionStorage.removeItem('freud-token');
                history.push('/login');
              }}
            >
              {defaultDom}
            </div>
          </Tooltip>
        );
      },
    },
  };
};

export const rootContainer = (container: React.ReactNode) => {
  return (
    <ConfigProvider
      theme={{ ...industrialTheme, algorithm: theme.darkAlgorithm }}
    >
      {container}
    </ConfigProvider>
  );
};

export const reactQuery = {
  devtool: {
    initialIsOpen: false,
  },
  queryClient: {
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
        networkMode: 'always',
      },
      mutations: {
        networkMode: 'always',
      },
    },
  },
};
