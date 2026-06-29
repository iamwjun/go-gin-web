import { request } from '@umijs/max';

// 用户登录
export async function userLogin(params: {
  username: string;
  password: string;
}) {
  return request('/v1/login/password', {
    method: 'POST',
    data: params,
  });
}

export async function queryUserInfo(options?: { [key: string]: any }) {
  return request<{
    data: API.CurrentUser;
  }>('/v1/user/info', {
    method: 'GET',
    ...(options || {}),
  });
}

export async function logout() {
  return request('/v1/logout', {
    method: 'POST',
    data: {},
  });
}
