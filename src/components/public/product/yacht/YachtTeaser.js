import PropTypes from 'prop-types';
import React from 'react';
import qs from 'query-string';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { YachtTeaserShape } from 'utils/shapes/product/YachtShape';
import Link from 'components/general/link/Link';
import Rating from 'components/general/Rating';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';
const userPlaceholder = '/img/user-placeholder-160.png';

const ContainerSC = styled(Link)`
  height: 150px;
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
  width: 150px;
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
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.small} ${props => props.theme.space.small};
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
  margin: 0;
`;
const InfoItemSC = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  margin-top: ${props => props.theme.space.xxxsmall};
  color: ${props => props.theme.palette.primary.light};
  font-size: ${props => props.theme.font.size.small};
`;
const InfoCostSC = styled(Typography)`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;

const YachtTeaser = ({ yacht, params }) => {
  const { t } = useI18n();
  const { from, to } = params;
  const search = qs.stringify({ from, to });
  return (
    <ContainerSC href={`${ROUTES.PROFILES}/${yacht?.id}?${search}`}>
      <PhotoContainerSC>
        <ImgSC
          alt={yacht?.name}
          src={yacht?.image?.thumbnail ?? userPlaceholder}
        />
      </PhotoContainerSC>
      <InfoSC>
        <InfoTopSC>
          {
            yacht?.name && (
              <InfoHeadingSC variant="h5">
                {yacht.name}
              </InfoHeadingSC>
            )
          }
          <InfoItemSC>15 Completed trips</InfoItemSC>
          {/*{*/}
          {/*  yacht?.insertedAt && (*/}
          {/*    <InfoItemSC>*/}
          {/*      <span>{`${t('public.search.teaser.account.member.since')}:`}</span>*/}
          {/*      <span>{format(new Date(yacht.insertedAt), 'PP')}</span>*/}
          {/*    </InfoItemSC>*/}
          {/*  )*/}
          {/*}*/}
        </InfoTopSC>
        <InfoBottomSC>
          <Rating
            score={4.9}
            totalReviews={345}
          />
          {/*<InfoCostSC variant="span">*/}
          {/*  {account?.offer?.total}*/}
          {/*  &nbsp;&euro;*/}
          {/*</InfoCostSC>*/}
        </InfoBottomSC>
      </InfoSC>
    </ContainerSC>
  );
};

YachtTeaser.propTypes = {
  yacht: YachtTeaserShape.isRequired,
  params: PropTypes.object.isRequired,
};

export default YachtTeaser;
