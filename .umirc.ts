import { defineConfig } from '@umijs/max';

import routes from './routes';

export default defineConfig({
  hash: true,
  publicPath: '/',
  analyze: {
    analyzerMode: 'static',
    openAnalyzer: false,
  },
  styledComponents: {},
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  reactQuery: {
    devtool: false,
  },
  layout: {
    title: '弗洛伊德',
  },
  routes,
  npmClient: 'pnpm',
  esbuildMinifyIIFE: true,
  favicons: ['/favicon.svg'],
  define: {
   'process.env.API_BASE_URL': 'http://192.168.1.17:8080',
  },
});
