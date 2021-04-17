import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import Typography from 'components/general/typography/Typography';
import LayoutDefault from 'components/layout/LayoutDefault';
import styled from 'styled-components';

const TitleSC = styled(Typography)`
  && {
    font-weight: 600;
    font-size ${({ theme }) => theme.font.size.xxlarge};
  }
`;

const BusinessDashboard = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault>
      <TitleSC variant="h1">{t('business.dashboard.title')}</TitleSC>
    </LayoutDefault>
  );
};

export default withAuth(BusinessDashboard, [Permission.BUSINESS]);
