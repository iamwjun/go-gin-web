import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <DefaultFooter
      copyright="Powered by Freud"
      style={{ background: 'transparent', borderTop: 'none' }}
    />
  );
};
