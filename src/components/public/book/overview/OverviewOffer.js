import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { getDateRangeExclusive } from 'utils/date';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { ProfileTeaserShape } from 'utils/shapes/ProfileShapes';
import Divider from 'components/general/Divider';
import Typography from 'components/general/typography/Typography';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styled from 'styled-components';

const DividerSC = styled(Divider)`
  margin-top: ${props => props.theme.space.small};
  margin-bottom: ${props => props.theme.space.small};
`;
const OverviewOfferSC = styled.div`
  background: white;
  padding: ${props => props.theme.space.small};
  border-radius: ${props => props.theme.border.radius.primary};
  border: 1px solid ${props => props.theme.border.color.primary};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
  ${({ theme }) => theme.media.desktop`
    display: block;
    width: 370px;
  `}
`;
const TitleSC = styled(Typography)`
  font-size: ${({ theme }) => theme.font.size.xxlarge};
`;
const OfferSC = styled.div`
  margin-top: ${props => props.theme.space.small};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xxsmall};
`;
const OfferItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${props => props.theme.font.size.medium};
`;
const OfferTotalSC = styled(OfferItemSC)`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;

const OverviewOffer = ({ from ,to, crew, crewHref, eurocents, commission, vat, total }) => {
  const { t } = useI18n();
  return (
    <OverviewOfferSC>
      <BusinessProfileTeaser
        account={crew}
        href={crewHref}
        target="_blank"
        isSmall
      />
      <DividerSC />
      <TitleSC variant="h3">{t('OverviewOffer.offer')}</TitleSC>
      <OfferSC>
        <OfferItemSC>
          <span>{t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(from), new Date(to)).length })}</span>
          <span>{formatCurrency(eurocents)}</span>
        </OfferItemSC>
        <OfferItemSC>
          <span>{t('OverviewOffer.skippit.fees')}</span>
          <span>{formatCurrency(commission)}</span>
        </OfferItemSC>
        <OfferItemSC>
          <span>{t('OverviewOffer.vat')}</span>
          <span>{formatCurrency(vat)}</span>
        </OfferItemSC>
        <Divider />
        <OfferTotalSC>
          <span>{t('OverviewOffer.total')}</span>
          <span>{formatCurrency(total)}</span>
        </OfferTotalSC>
      </OfferSC>
    </OverviewOfferSC>
  );
}

OverviewOffer.propTypes = {
  from: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  crew: ProfileTeaserShape.isRequired,
  crewHref: PropTypes.string.isRequired,
  eurocents: PropTypes.number.isRequired,
  commission: PropTypes.number.isRequired,
  vat: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

export default OverviewOffer;
