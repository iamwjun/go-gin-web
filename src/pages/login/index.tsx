import { Footer } from '@/components';
import { userLogin } from '@/services';
import { LoginForm, ProFormCheckbox, ProFormText } from '@ant-design/pro-components';
import { history, Helmet, useModel } from '@umijs/max';
import { Alert, App } from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { flushSync } from 'react-dom';

const useStyles = createStyles(({ token }) => {
  return {
    action: {
      marginLeft: '8px',
      color: 'rgba(255, 255, 255, 0.4)',
      fontSize: '24px',
      verticalAlign: 'middle',
      cursor: 'pointer',
      transition: 'color 0.3s',
      '&:hover': {
        color: token.colorPrimary,
      },
    },
    lang: {
      width: 42,
      height: 42,
      lineHeight: '42px',
      position: 'fixed',
      right: 16,
      borderRadius: token.borderRadius,
      ':hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: '#1F1B2D',
    },
    main: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
    },
    card: {
      width: '100%',
      maxWidth: 420,
      padding: '40px 40px 32px',
      background: '#28243D',
      borderRadius: 12,
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)',
    },
    logoRow: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 32,
    },
    logoImg: {
      width: 36,
      height: 36,
    },
    logoText: {
      fontSize: 20,
      fontWeight: 600,
      color: '#8D5EF9',
      letterSpacing: '-0.02em',
    },
    title: {
      marginBottom: 28,
      fontSize: 26,
      fontWeight: 700,
      color: '#FFFFFF',
      lineHeight: 1.3,
    },
    submitBtn: {
      height: 44,
      borderRadius: 10,
      fontSize: 15,
      fontWeight: 600,
      background: '#8D5EF9 !important',
      borderColor: '#8D5EF9 !important',
      '&:hover': {
        background: '#9D6EFF !important',
        borderColor: '#9D6EFF !important',
      },
    },
    formItem: {
      '& .ant-form-item-label > label': {
        color: '#FFFFFF',
        fontSize: 14,
      },
      '& .ant-input-affix-wrapper, & .ant-input': {
        borderRadius: 10,
        borderColor: '#36324D',
        background: '#1F1B2D',
        color: '#FFFFFF',
        '&:hover': {
          borderColor: '#8D5EF9',
        },
        '&:focus, &.ant-input-affix-wrapper-focused': {
          borderColor: '#8D5EF9',
          boxShadow: '0 0 0 2px rgba(141, 94, 249, 0.2)',
        },
        '&::placeholder': {
          color: '#7A7A7A',
        },
      },
      '& .ant-input-affix-wrapper .ant-input': {
        background: 'transparent',
        color: '#FFFFFF',
        '&::placeholder': {
          color: '#7A7A7A',
        },
      },
      '& .anticon': {
        color: '#A0A0A0',
      },
    },
  };
});

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      message={content}
      type="error"
      showIcon
    />
  );
};

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({});
  const { initialState, setInitialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const { message } = App.useApp();

  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    if (userInfo) {
      flushSync(() => {
        setInitialState((s) => ({
          ...s,
          currentUser: userInfo,
        }));
      });
    }
  };

  const handleSubmit = async (values: API.LoginParams) => {
    try {
      const msg = await userLogin({ ...values });
      if (msg.code === 200) {
        sessionStorage.setItem('freud-token', msg?.data?.token || '');
        const defaultLoginSuccessMessage = '登录成功！';
        message?.success?.(defaultLoginSuccessMessage);
        await fetchUserInfo();
        const urlParams = new URL(window.location.href).searchParams;
        history.push(urlParams.get('redirect') || '/');
        return;
      }
      setUserLoginState(msg);
    } catch (error) {
      const defaultLoginFailureMessage = '登录失败，请重试！';
      console.log(error);
      message?.error?.(defaultLoginFailureMessage);
    }
  };

  return (
    <div className={styles.container}>
      <Helmet>
        <title>登录</title>
      </Helmet>
      <div className={styles.main}>
        <div className={styles.card}>
        <LoginForm
          logo={null}
          title={null}
          subTitle={null}
          contentStyle={{
            padding: 0,
            maxWidth: '100%',
          }}
          initialValues={{
            autoLogin: true,
          }}
          onFinish={async (values) => {
            await handleSubmit(values as API.LoginParams);
          }}
          submitter={{
            searchConfig: {
              submitText: '登录',
            },
            submitButtonProps: {
              className: styles.submitBtn,
              size: 'large',
              block: true,
              children: '登录',
            },
            resetButtonProps: false,
          }}
        >
          <div className={styles.logoRow}>
            <img alt="logo" src="/favicon.svg" className={styles.logoImg} />
            <span className={styles.logoText}>说说星座管理平台</span>
          </div>
          <div className={styles.title}>登录</div>
          {userLoginState?.code && userLoginState?.code !== 200 && (
            <LoginMessage content="账户或密码错误" />
          )}
          <ProFormText
            name="account"
            label="用户名"
            className={styles.formItem}
            fieldProps={{
              size: 'large',
              placeholder: '请输入用户名',
              style: { borderRadius: 10 },
            }}
            rules={[
              {
                required: true,
                message: '请输入用户名',
              },
            ]}
          />
          <ProFormText.Password
            name="password"
            label="密码"
            className={styles.formItem}
            fieldProps={{
              size: 'large',
              placeholder: '请输入密码',
              style: { borderRadius: 10 },
            }}
            rules={[
              {
                required: true,
                message: '请输入密码',
              },
            ]}
          />
          <ProFormCheckbox
            name="autoLogin"
            style={{
              marginBottom: 24,
              color: '#FFFFFF',
            }}
          >
            记住我
          </ProFormCheckbox>
        </LoginForm>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
