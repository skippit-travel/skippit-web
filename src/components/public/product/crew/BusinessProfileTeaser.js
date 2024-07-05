import PropTypes from 'prop-types';
import React from 'react';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import OfferShape from 'utils/shapes/OfferShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { ProfileTeaserShape } from 'utils/shapes/ProfileShapes';
import Link from 'components/general/link/Link';
import Rating from 'components/general/Rating';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';
const userPlaceholder = '/img/user-placeholder-160.png';

const ContainerSC = styled(Link)`
  height: ${props => props.$isSmall ? 110 : 150}px;
  display: flex;
  justify-content: flex-start;
  overflow: hidden;
  text-decoration: none;
  border-radius: ${props => props.theme.border.radius.primary};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
  &:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, .12), 0 1px 2px rgba(0,0,0,.24);
  }
`;
const PhotoContainerSC = styled.div`
  width: ${props => props.$isSmall ? 110 : 150}px;
`;
const ImgSC = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
`;
const InfoSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: ${({ theme: { space }, $isSmall }) => $isSmall ? `${space.xxsmall} ${space.xsmall}` : `${space.xsmall} ${space.small} ${space.small}`};
`;
const InfoTopSC = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
const InfoBottomSC = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;
const InfoHeadingSC = styled(Typography)`
  && {
    margin: 0;
    font-size: ${({ theme, $isSmall }) => $isSmall ? theme.font.size.large : theme.font.size.xlarge};
  }
`;
const InfoItemSC = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  margin-top: ${props => props.theme.space.xxxsmall};
  color: ${props => props.theme.palette.primary.light};
  font-size: ${({ theme, $isSmall }) => $isSmall ? theme.font.size.xsmall : theme.font.size.small};
`;
const InfoCostSC = styled(Typography)`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;

const BusinessProfileTeaser = ({ account, offer, href, target = '_self', isSmall = false }) => {
  const { t } = useI18n();
  return (
    <ContainerSC href={href} target={target} $isSmall={isSmall}>
      <PhotoContainerSC $isSmall={isSmall}>
        <ImgSC
          alt="profile"
          src={account?.user?.photo?.thumbnail ?? userPlaceholder}
        />
      </PhotoContainerSC>
      <InfoSC $isSmall={isSmall}>
        <InfoTopSC>
          {
            account?.name && (
              <InfoHeadingSC variant="h5" $isSmall={isSmall}>
                {account.name}
              </InfoHeadingSC>
            )
          }
          {
            account.completedTrips && (
              <InfoItemSC $isSmall={isSmall}>{t('BusinessProfileTeaser.completedTrips', { smart_count: account.completedTrips })}</InfoItemSC>
            )
          }
          {
            !account.completedTrips && (
              <InfoItemSC $isSmall={isSmall}>{t('BusinessProfileTeaser.newMember')}</InfoItemSC>
            )
          }
          {
            account?.insertedAt && (
              <InfoItemSC $isSmall={isSmall}>
                <span>{`${t('public.search.teaser.account.member.since')}:`}</span>
                <span>{format(new Date(account?.insertedAt), 'PP')}</span>
              </InfoItemSC>
            )
          }
        </InfoTopSC>
        <InfoBottomSC>
          <Rating
            score={4.9}
            totalReviews={345}
          />
          {
            offer && (
              <InfoCostSC variant="span">{formatCurrency(offer?.total)}</InfoCostSC>
            )
          }
        </InfoBottomSC>
      </InfoSC>
    </ContainerSC>
  );
};

BusinessProfileTeaser.propTypes = {
  account: ProfileTeaserShape.isRequired,
  offer: OfferShape,
  href: PropTypes.string.isRequired,
  target: PropTypes.string,
  isSmall: PropTypes.bool
};

export default BusinessProfileTeaser;
