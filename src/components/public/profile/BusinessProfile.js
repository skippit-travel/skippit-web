import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { useRouter } from 'next/router';
import { PhotoType } from 'utils/common-utils';
import { getImageUrl, SIZE } from 'utils/file-utils';
import Chip from '@material-ui/core/Chip';
import BusinessProfileCheckAvailability from 'components/public/profile/BusinessProfileCheckAvailability';
import styled from 'styled-components';

const Profile = styled.div`
  display: grid;
  grid-gap: 1rem;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-areas:
    "image info book"
    "bio bio empty";
`;
const ProfilePhoto = styled.div`
  grid-area: image;

  img {
    width: 100%;
  }
`;
const ProfileInfo = styled.div`
  grid-area: info;
  display: flex;
  flex-direction: column;

  ul {
    display: flex;

    li:not(:last-child) {
      margin-right: 1rem;
    }
  }
`;
const ProfileInfoItem = styled.div`
  margin: 0.4rem 0;
`;
const ProfileBook = styled.div`
  grid-area: book;
  justify-self: self-end;
`;
const ProfileBio = styled.p`
  grid-area: bio;
`;

const BusinessProfile = ({ profile, onBook, t }) => {
  const router = useRouter();
  const { from, to } = router.query;
  const photo = useMemo(() => profile.photos?.filter(p => p.type === PhotoType.PROFILE), [profile]);

  if (!profile) return null;
  return (
    <Profile>
      <ProfilePhoto>
        {
          profile.photo?.length > 0 && (
            <img
              alt="profile"
              src={getImageUrl(photo[0].filename, SIZE.SMALL)}
            />
          )
        }
      </ProfilePhoto>
      <ProfileInfo>
        <ProfileInfoItem as="label">
          {profile.firstName && profile.lastName && `${profile.firstName} ${profile.lastName}`}
        </ProfileInfoItem>
        <ProfileInfoItem>
          {
            profile.types?.map(type => (
              <Chip
                key={type}
                label={type}
              />
            ))
          }
        </ProfileInfoItem>
        {
          profile.phone && (
            <ProfileInfoItem as="label">{profile.phone}</ProfileInfoItem>
          )
        }
        {
          profile.birthday && (
            <ProfileInfoItem as="label">{profile.birthday}</ProfileInfoItem>
          )
        }
        {
          profile.licences && (
            <ProfileInfoItem as="ul">
              {profile.licences.map(l => <li key={l.id}>{l.descr}</li>)}
            </ProfileInfoItem>
          )
        }
        {
          profile.languages && (
            <ProfileInfoItem as="ul">
              {profile.languages.map(l => <li key={l.id}>{l.descr}</li>)}
            </ProfileInfoItem>
          )
        }
        {
          profile.characters && (
            <ProfileInfoItem as="ul">
              {profile.characters.map(c => <li key={c.id}>{c.descr}</li>)}
            </ProfileInfoItem>
          )
        }
        {
          profile.areaGroups && (
            <ProfileInfoItem as="ul">
              {profile.areaGroups.map(ag => <li key={ag.id}>{t(ag.code)}</li>)}
            </ProfileInfoItem>
          )
        }
      </ProfileInfo>
      <ProfileBook>
        <BusinessProfileCheckAvailability
          id={profile.id}
          requireApproval={profile.requireApproval}
          initialValues={{ from, to }}
          onBook={onBook}
        />
      </ProfileBook>
      <ProfileBio>
        {profile.bio}
      </ProfileBio>
    </Profile>
  );
};

BusinessProfile.propTypes = {
  profile: PropTypes.object.isRequired,
  onBook: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfile;
