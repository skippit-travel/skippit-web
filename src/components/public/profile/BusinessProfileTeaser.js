import PropTypes from 'prop-types';
import React from 'react';
import ROUTES from 'utils/vars/routes';
import PhotoType from 'utils/vars/commons/PhotoType';
import { SIZE, getImageUrl } from 'utils/file-utils';
import addDays from 'date-fns/addDays';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ThumbnailSC = styled(Link)`
  height:150px;
  display:flex;
  justify-content:flex-start;
`;
const ThumbnailPhotoSC = styled.div`
  width:150px;
`;
const ThumbnailPhotoImgSC = styled.img`
  height:100%;
  width:100%;
  object-fit:cover;
`;
const ThumbnailInfoSC = styled.div`
  padding:1rem;
`;
const InfoHeadingSC = styled(Typography)`
  margin: 0;
`;
const ThumbnailChipsSC = styled.div`
  margin-top:1rem;
`;
const ThumbnailChipSC = styled(Chip)`
  cursor: pointer;
  &:not(:last-child) {
    margin-right:.5rem;
  }
`;

const BusinessProfileTeaser = ({ account, params }) => {
  const { id, firstName, lastName, types } = account;
  const from = params.date;
  const to = addDays(new Date(params.date), params.days - 1).toISOString();
  const search = qs.stringify({ from, to });
  const photo = account?.photos?.filter(p => p.type === PhotoType.PROFILE);

  return (
    <ThumbnailSC href={`${ROUTES.PROFILES}/${id}?${search}`}>
      <ThumbnailPhotoSC>
        {
          photo && photo.length > 0 && (
            <ThumbnailPhotoImgSC
              alt="profile"
              src={getImageUrl(photo[0].filename, SIZE.THUMBNAIL)}
            />
          )
        }
      </ThumbnailPhotoSC>
      <ThumbnailInfoSC>
        {
          firstName && lastName && (
            <InfoHeadingSC variant="h3">
              {firstName}
              &nbsp;
              {lastName}
            </InfoHeadingSC>
          )
        }
        {
          (!firstName || !lastName) && (
            <InfoHeadingSC>Unknown</InfoHeadingSC>
          )
        }
        <ThumbnailChipsSC>
          {
            types?.map(t => (
              <ThumbnailChipSC
                key={t}
                label={t}
              />
            ))
          }
        </ThumbnailChipsSC>
      </ThumbnailInfoSC>
    </ThumbnailSC>
  );
};

BusinessProfileTeaser.propTypes = {
  account: PropTypes.object.isRequired,
  params: PropTypes.object.isRequired,
};

export default BusinessProfileTeaser;
