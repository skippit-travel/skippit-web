import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import ROUTES from 'utils/vars/routes';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import LayoutDefault from 'components/layout/LayoutDefault';
import styled from 'styled-components';

const TitleSC = styled(Typography)`
  && {
    font-weight: 600;
    font-size ${({ theme }) => theme.font.size.xxlarge};
  }
`;
const ListingItemSC = styled(Link)`
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.space.large};
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const ListingsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault>
      <TitleSC variant="h1">{t('business.listings.title')}</TitleSC>
      <ListingItemSC href={ROUTES.BUSINESS_PROFILE_LISTING_LICENCE}>
        {t('business.listings.skipper')}
        <NavigateNextIcon />
      </ListingItemSC>
    </LayoutDefault>
  );
};

export default withAuth(ListingsPage, [Permission.BUSINESS]);
