export default {
  'POST /login': (_req: any, res: any) => {
    setTimeout(() => {
      res.json({
        msg: '操作成功',
        code: 200,
        token: 'eyJhbGciOiJIUzUxMiJ9',
      });
    }, 300);
  },
  'POST /getInfo': (_req: any, res: any) => {
    res.json({
      msg: '操作成功',
      code: 200,
      permissions: [],
      roles: ['user'],
      isDefaultModifyPwd: false,
      isPasswordExpired: false,
      user: {},
    });
  },
  'POST /getRouters': (_req: any, res: any) => {
    res.json({ msg: '操作成功', code: 200, data: [] });
  },
};
