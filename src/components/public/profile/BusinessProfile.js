import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import { format } from 'utils/date';
import OfferShape from 'utils/shapes/OfferShape';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import { UploadType } from 'utils/vars/commons/file-vars';
import Rating from 'components/general/Rating';
import Typography from 'components/general/typography/Typography';
import BusinessProfileCheckAvailability from 'components/public/profile/BusinessProfileCheckAvailability';
import BusinessProfileCheckAvailabilityMobile from 'components/public/profile/BusinessProfileCheckAvailabilityMobile';
import styled from 'styled-components';
import mediaQueries from 'utils/media-queries';

const Gallery = dynamic(import('components/general/photo/Gallery'));
const userPlaceholder = '/img/user-placeholder-160.png';

// TODO: Replace with actual user uploaded photos (when implemented)
const images = [
  'https://placekitten.com/1500/500',
  'https://placekitten.com/1500/1500',
  'https://placekitten.com/4000/3000',
  'https://placekitten.com/800/1200',
  'https://placekitten.com/400/1000',
];

const ProfileSC = styled.div`
  width: 100%;
  ${mediaQueries.desktop`
    display: flex;
  `}
`;
const MainSC = styled.div`
  ${mediaQueries.desktop`
    flex: 1;
    margin-right: ${props => props.theme.space.medium};
  `}
`;
const AsideSC = styled.aside`
  ${mediaQueries.desktop`
    width: 350px;
  `}
`;
const HeaderSC = styled.div`
  ${mediaQueries.desktop`
    padding: 0 ${props => props.theme.space.xxsmall};
    display: flex;
    gap: ${props => props.theme.space.small};
    margin-bottom: ${props => props.theme.space.medium};
  `}
`;
const PhotoSC = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 44px;
  ${mediaQueries.desktop`
    width: 125px;
    height: 125px;
  `}
`;
const InfoSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xxsmall};
  padding: ${props => props.theme.space.small} ${props => props.theme.space.xxsmall};
  ${mediaQueries.desktop`
    padding: ${props => props.theme.space.xxsmall} 0;
  `}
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
`;
const InfoBottomLeftSC = styled.div`
`;
const InfoBottomRightSC = styled.div`
  justify-self: flex-end;
`;
const InfoItemSC = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  margin-top: ${props => props.theme.space.xxxsmall};
  color: ${props => props.theme.palette.primary.light};
  font-size: ${props => props.theme.font.size.small};
`;
const NameSC = styled(Typography)`
  && {
    font-size: ${props => props.theme.font.size.xxlarge};
  }
`;
const DetailsSC = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${props => props.theme.space.medium} ${props => props.theme.space.xxsmall};
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;
const DetailsSectionSC = styled.div`
  flex: 1 1 0;
`;
const ProfileBioSC = styled.div`
  padding: ${props => props.theme.space.medium} ${props => props.theme.space.xxsmall};
  line-height: 1.5;
  word-break: break-word;
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;
const DetailsSectionTitleSC = styled.h3`
  margin-bottom: ${props => props.theme.space.xsmall};
`;
const DetailsSectionItemSC = styled.li`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  margin-top: ${props => props.theme.space.xxsmall};
  &:not(:last-child) {
    margin-bottom: ${props => props.theme.space.xxsmall};
  }
`;

const BusinessProfile = ({ profile, from, to, availableDates, offer, onBook, t }) => {
  const profilePhoto = profile?.photos?.filter(photo => photo.uploadType === UploadType.PROFILE)?.[0]?.medium;
  if (!profile) return null;
  return (
    <ProfileSC>
      <MainSC>
        <HeaderSC>
          <PhotoSC
            alt=""
            src={profilePhoto ?? userPlaceholder}
          />
          <InfoSC>
            <InfoTopSC>
              <NameSC variant="h1">{profile.name}</NameSC>
              <Rating
                score={4.9}
                totalReviews={345}
              />
            </InfoTopSC>
            <InfoBottomSC>
              <InfoBottomLeftSC>
                <InfoItemSC>
                  <span>{profile?.types?.map(type => t(`public.profile.type.${type}`))}</span>
                </InfoItemSC>
                <InfoItemSC>
                  <span>{`${t('public.profile.member.since')}:`}</span>
                  <span>{format(new Date(profile?.insertedAt), 'PP')}</span>
                </InfoItemSC>
                <InfoItemSC>
                  <span>Usually responds withing 5 hours</span>
                </InfoItemSC>
              </InfoBottomLeftSC>
              <InfoBottomRightSC>
                <InfoItemSC>15 Completed trip</InfoItemSC>
              </InfoBottomRightSC>
            </InfoBottomSC>
          </InfoSC>
        </HeaderSC>
        <ProfileBioSC>
          <DetailsSectionTitleSC>{t('public.profile.about')}</DetailsSectionTitleSC>
          {profile.bio}
        </ProfileBioSC>
        <DetailsSC>
          <DetailsSectionSC>
            <Gallery images={images} />
          </DetailsSectionSC>
        </DetailsSC>
        <DetailsSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>{t('public.profile.speaks')}</DetailsSectionTitleSC>
            <ul>
              {
                profile?.languages?.map(language => (
                  <DetailsSectionItemSC key={language.id}>
                    {language.description}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>{t('public.profile.licence-types')}</DetailsSectionTitleSC>
            <ul>
              {
                profile?.licenceTypes?.map(type => (
                  <DetailsSectionItemSC key={type}>
                    {t(type)}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>{t('public.profile.travels')}</DetailsSectionTitleSC>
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
        <DetailsSC>
          <DetailsSectionSC>
            <DetailsSectionTitleSC>{t('public.profile.qualifications')}</DetailsSectionTitleSC>
            <ul>
              {
                profile?.qualifications?.map(qualification => (
                  <DetailsSectionItemSC key={qualification.id}>
                    {qualification.licence?.description ?? qualification.other}
                  </DetailsSectionItemSC>
                ))
              }
            </ul>
          </DetailsSectionSC>
        </DetailsSC>
      </MainSC>
      <AsideSC>
        <BusinessProfileCheckAvailability
          id={profile.id}
          from={from}
          to={to}
          availableDates={availableDates}
          offer={offer}
          requireApproval={profile.requireApproval}
          onBook={onBook}
          t={t}
        />
        <BusinessProfileCheckAvailabilityMobile
          id={profile.id}
          from={from}
          to={to}
          availableDates={availableDates}
          offer={offer}
          requireApproval={profile.requireApproval}
          onBook={onBook}
          t={t}
        />
      </AsideSC>
    </ProfileSC>
  );
};

BusinessProfile.propTypes = {
  profile: ProfileShape,
  from: PropTypes.string,
  to: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  onBook: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfile.defaultProps = {
  profile: undefined,
  from: undefined,
  to: undefined,
  offer: undefined,
};

export default BusinessProfile;
