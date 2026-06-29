export default [
  {
    path: '/login',
    layout: false,
    component: './login',
  },
  {
    name: '首页总览',
    path: '/',
    hideInMenu: true,
    redirect: '/homepage/data-overview',
  },
  {
    name: '首页总览',
    path: '/homepage',
    icon: 'HomeFilled',
    routes: [
      {
        name: '数据概览',
        path: 'data-overview',
        component: './exception/under-construction',
      },
    ],
  },
  {
    name: '咨询师管理',
    path: '/data-standards',
    icon: 'LayoutFilled',
    routes: [
      {
        name: '咨询师列表',
        path: 'field-unit-standards',
        component: './example',
      },
      {
        name: '入驻管理',
        path: 'indicator-description',
        component: './example',
      },
    ],
  },
 {
    name: '安全与权限',
    path: '/security',
    icon: 'SafetyCertificateFilled',
    routes: [
      {
        name: '用户管理',
        path: 'user-management',
        component: './security/user-management/index.tsx',
      },
      {
        name: '角色管理',
        path: 'role-management',
        component: './security/role-management/index.tsx',
      },
    ],
  },
  {
    name: '系统管理',
    path: '/system',
    icon: 'SettingFilled',
    routes: [
      {
        name: '数据字典',
        path: 'data-dictionary',
        component: './example',
      },
      {
        name: '关于系统',
        path: 'about',
        component: './exception/under-construction',
      },
    ],
  },
  {
    name: '403',
    path: '/exception/403',
    hideInMenu: true,
    component: './exception/403',
  },
  {
    name: '404',
    path: '/exception/404',
    hideInMenu: true,
    component: './exception/404',
  },
  {
    name: '405',
    path: '/exception/405',
    hideInMenu: true,
    component: './exception/405',
  },
  {
    name: '建设中',
    path: '/exception/under-construction',
    hideInMenu: true,
    component: './exception/under-construction',
  },
];
