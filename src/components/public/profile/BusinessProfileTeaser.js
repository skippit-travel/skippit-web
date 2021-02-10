import PropTypes from 'prop-types';
import React from 'react';
import ROUTES from 'utils/vars/routes';
import { SIZE, getImageUrl } from 'utils/file-utils';
import addDays from 'date-fns/addDays';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const userPlaceholder = '/img/user-placeholder-160.png';

const ContainerSC = styled(Link)`
  height: 150px;
  display: flex;
  justify-content: flex-start;
  overflow: hidden;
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
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.small};
`;
const InfoHeadingSC = styled(Typography)`
  margin: 0;
`;
const TypeContainerSC = styled.div`
  margin-top: 1rem;
`;
const TypeSC = styled(Chip)`
  cursor: pointer;
  &:not(:last-child) {
    margin-right: .5rem;
  }
`;

const BusinessProfileTeaser = ({ account, params }) => {
  const from = params.date;
  const to = addDays(new Date(params.date), params.days - 1).toISOString();
  const search = qs.stringify({ from, to });

  return (
    <ContainerSC href={`${ROUTES.PROFILES}/${account?.id}?${search}`}>
      <PhotoContainerSC>
        {
          <ImgSC
            alt="profile"
            src={
              account?.profilePhoto
                ? getImageUrl(account.profilePhoto.filename, SIZE.THUMBNAIL)
                : userPlaceholder
            }
          />
        }
      </PhotoContainerSC>
      <InfoSC>
        {
          account?.name && (
            <InfoHeadingSC variant="h5">
              {account.name}
            </InfoHeadingSC>
          )
        }
        <TypeContainerSC>
          {
            account?.types?.map(t => (
              <TypeSC
                key={t}
                label={t}
              />
            ))
          }
        </TypeContainerSC>
      </InfoSC>
    </ContainerSC>
  );
};

BusinessProfileTeaser.propTypes = {
  account: PropTypes.object.isRequired,
  params: PropTypes.object.isRequired,
};

export default BusinessProfileTeaser;
