import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { useRouter } from 'next/router';
import { getImageUrl, SIZE } from 'utils/file-utils';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import Chip from '@material-ui/core/Chip';
import BusinessProfileCheckAvailability from 'components/public/profile/BusinessProfileCheckAvailability';
import styled from 'styled-components';

const userPlaceholder = '/img/user-placeholder-160.png';

const ProfileSC = styled.div`
  display: flex;
  width: 100%;
`;
const MainSC = styled.div`
  flex: 1;
  margin-right: ${props => props.theme.space.medium};
`;
const AsideSC = styled.aside`
  width: 350px;
`;
const HeaderSC = styled.div`
  display: flex;
  margin-bottom: ${props => props.theme.space.medium};
`;
const PhotoSC = styled.img`
  width: 205px;
  height: 205px;
  object-fit: cover;
  border-radius: 44px;
`;
const UserSC = styled.div`
  padding: ${props => props.theme.space.xsmall} 0;
  margin-left: ${props => props.theme.space.medium};
`;
const NameSC = styled.h2`
  margin-bottom: ${props => props.theme.space.small};
`;
const DetailsSC = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${props => props.theme.space.medium} 0;
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;
const DetailsSectionSC = styled.div`
`;
const ProfileBioSC = styled.p`
  padding: ${props => props.theme.space.medium} 0;
  line-height: 1.5;
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;
const DetailsSectionTitleSC = styled.h3`
  margin-bottom: ${props => props.theme.space.xsmall};
`;
const DetailsSectionItemSC = styled.li`
  margin-top: ${props => props.theme.space.xxsmall};
  &:not(:last-child) {
    margin-bottom: ${props => props.theme.space.xxsmall};
  }
`;

const BusinessProfile = ({ profile, onBook, t }) => {
  const router = useRouter();
  const { from, to } = router.query;
  const photo = useMemo(() => getImageUrl(profile?.photos?.filter(p => p.type === UploadType.PROFILE)?.[0].filename, SIZE.SMALL), [profile]);

  if (!profile) return null;
  return (
    <ProfileSC>
      <MainSC>
        <HeaderSC>
          <PhotoSC
            src={photo ?? userPlaceholder}
            alt={t('business.profile.photo.alt')}
          />
          <UserSC>
            <NameSC>{profile.name}</NameSC>
            {
              profile.types?.map(type => (
                <Chip
                  key={type}
                  label={type}
                />
              ))
            }
          </UserSC>
        </HeaderSC>
        <DetailsSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>Licences</DetailsSectionTitleSC>
            <ul>
              {
                profile?.licences?.map(licence => (
                  <DetailsSectionItemSC key={licence.id}>
                    {licence.descr}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>Speaks</DetailsSectionTitleSC>
            <ul>
              {
                profile?.languages?.map(language => (
                  <DetailsSectionItemSC key={language.id}>
                    {language.descr}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>Travels to</DetailsSectionTitleSC>
            <ul>
              {
                profile?.areaGroups?.map(areaGroup => (
                  <DetailsSectionItemSC key={areaGroup.id}>
                    {t(areaGroup.code)}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
        </DetailsSC>
        <ProfileBioSC>
          {profile.bio}
        </ProfileBioSC>
      </MainSC>
      <AsideSC>
        <BusinessProfileCheckAvailability
          id={profile.id}
          requireApproval={profile.requireApproval}
          initialValues={{ from, to }}
          onBook={onBook}
        />
      </AsideSC>
    </ProfileSC>
  );
};

BusinessProfile.propTypes = {
  profile: ProfileShape,
  onBook: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfile.defaultProps = {
  profile: undefined,
};

export default BusinessProfile;
