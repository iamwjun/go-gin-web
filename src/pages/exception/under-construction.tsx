import { PageContainer } from '@ant-design/pro-components';
import { ResultPage } from '@/components/ResultPage';

export default () => {
  return (
    <PageContainer>
      <ResultPage
        status="404"
        title="功能建设中"
        subTitle="该功能正在开发中，敬请期待。"
      />
    </PageContainer>
  );
};