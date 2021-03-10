import PropTypes from 'prop-types';
import React from 'react';
import ROUTES from 'utils/vars/routes';
import qs from 'query-string';
import { ProfileTeaserShape } from 'utils/shapes/ProfileShapes';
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
  justify-content: space-between;
  align-items: center;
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
const InfoCostSC = styled(Typography)`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;

const BusinessProfileTeaser = ({ account, params }) => {
  const { from, to } = params;
  const search = qs.stringify({ from, to });
  return (
    <ContainerSC href={`${ROUTES.PROFILES}/${account?.id}?${search}`}>
      <PhotoContainerSC>
        <ImgSC
          alt="profile"
          src={account?.profilePhoto?.thumbnail ?? userPlaceholder}
        />
      </PhotoContainerSC>
      <InfoSC>
        <InfoTopSC>
          {
            account?.name && (
              <InfoHeadingSC variant="h5">
                {account.name}
              </InfoHeadingSC>
            )
          }
        </InfoTopSC>
        <InfoBottomSC>
          <Rating
            score={4.9}
            totalReviews={345}
          />
          <InfoCostSC variant="span">
            {account?.offer?.eurocents}
            &nbsp;&euro;
          </InfoCostSC>
        </InfoBottomSC>
      </InfoSC>
    </ContainerSC>
  );
};

BusinessProfileTeaser.propTypes = {
  account: ProfileTeaserShape.isRequired,
  params: PropTypes.object.isRequired,
};

export default BusinessProfileTeaser;
