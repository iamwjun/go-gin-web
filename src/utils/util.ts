import { history } from '@umijs/max';

export function redirectToLogin({
  loginPath = '/login',
  redirectParam = 'redirect',
} = {}) {
  const { pathname, search, hash } = window.location;

  const redirect = encodeURIComponent(`${pathname}${search}${hash}`);

  history.push(`${loginPath}?${redirectParam}=${redirect}`);
}
