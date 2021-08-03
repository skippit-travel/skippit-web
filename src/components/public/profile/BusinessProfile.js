import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { format } from 'utils/date';
import { getDocUrl } from 'utils/file-utils';
import mediaQueries from 'utils/media-queries';
import OfferShape from 'utils/shapes/OfferShape';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import { UserInfoShape } from 'utils/shapes/UserInfoShape';
import AttachFileIcon from '@material-ui/icons/AttachFile';
import Link from 'components/general/link/Link';
import Sticky from 'components/general/Sticky';
import Rating from 'components/general/Rating';
import Typography from 'components/general/typography/Typography';
import BusinessProfileCheckAvailability from 'components/public/profile/BusinessProfileCheckAvailability';
import BusinessProfileCheckAvailabilityMobile from 'components/public/profile/BusinessProfileCheckAvailabilityMobile';
import styled from 'styled-components';

const Gallery = dynamic(import('components/general/photo/Gallery'));
const userPlaceholder = '/img/user-placeholder-160.png';

// TODO: Replace with actual user uploaded photos (when implemented)
// const images = [
//   'https://placekitten.com/1500/500',
//   'https://placekitten.com/1500/1500',
//   'https://placekitten.com/4000/3000',
//   'https://placekitten.com/800/1200',
//   'https://placekitten.com/400/1000',
// ];

const LayoutLinkSC = styled(Link)`
  ${mediaQueries.desktop`
    position: absolute;
    left: 50px;
  `}
`;
const ProfileSC = styled.div`
  width: 100%;
  ${({ layout, theme }) => layout === '2' && `
    display: flex;
    flex-direction: column;
    gap: ${theme.space.large};
  `}
`;
const ContainerSC = styled.div`
  width: 100%;
  ${mediaQueries.desktop`
    display: flex;
    gap: ${({ theme }) => theme.space.xxlarge};
  `}
`;
const MainSC = styled.div`
  ${mediaQueries.desktop`
    flex: 1;
  `}
`;
const AsideSC = styled.aside`
  ${mediaQueries.desktop`
    width: 370px;
  `}
`;
const CheckAvailabilityDesktopSC = styled(BusinessProfileCheckAvailability)`
  ${({ isSticky }) => isSticky && `
    position: fixed;
    top: 88px;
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
  display: flex;
  flex-direction: column;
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
const EditLinkSC = styled(Link)`
  margin-top: auto;
  margin-left: auto;
`;
const NameSC = styled(Typography)`
  && {
    font-size: ${props => props.theme.font.size.xxlarge};
  }
`;
const DetailsSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xxxlarge};
  padding: ${props => props.theme.space.medium} ${props => props.theme.space.xxsmall};
  border-top: 1px solid ${props => props.theme.border.color.primary};
  ${mediaQueries.tablet`
    flex-direction: row;
    gap: 0;
    justify-content: space-between;
  `}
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
const DownloadCVSC = styled.a`
  padding:
          ${({ theme }) => theme.space.xsmall}
          ${({ theme }) => theme.space.small}
          ${({ theme }) => theme.space.xsmall}
          ${({ theme }) => theme.space.xsmall};
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: ${({ theme }) => theme.space.xsmall};
  text-decoration: none;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: ${({ theme }) => theme.border.radius.small};
  &:hover {
    text-decoration: underline;
    box-shadow: 0 1px 2px 0 rgba(0,0,0,0.2);
  }
`;

const BusinessProfile = ({ profile, userInfo, from, to, availableDates, offer, onBook, t }) => {
  const router = useRouter();
  const layout = router.query.layout ?? '1';
  const images = profile?.galleryPhotos
    ?.filter(image => image.uploadType === UploadType.ACCOUNT)
    ?.map(image => image.medium) ?? [];

  if (!profile) return null;
  return (
    <ProfileSC layout={layout}>
      {
        layout === '1' && (
          <LayoutLinkSC href={{ pathname: router.pathname, query: { ...router.query, layout: 2 } }}>Try layout 2</LayoutLinkSC>
        )
      }
      {
        layout === '2' && (
          <LayoutLinkSC href={{ pathname: router.pathname, query: { ...router.query, layout: 1 } }}>Try layout 1</LayoutLinkSC>
        )
      }
      {
        layout === '2' && (
          <Gallery images={images} />
        )
      }
      <ContainerSC>
        <MainSC>
          <HeaderSC>
            <PhotoSC
              alt=""
              src={profile?.userPhoto?.small ?? userPlaceholder}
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
                  <InfoItemSC>15 Completed trips</InfoItemSC>
                  {
                    userInfo?.isViewerProfileOwner && (
                      <EditLinkSC href="/business/profile/edit">
                        {t('public.profile.edit')}
                      </EditLinkSC>
                    )
                  }
                </InfoBottomRightSC>
              </InfoBottomSC>
            </InfoSC>
          </HeaderSC>
          <ProfileBioSC>
            <DetailsSectionTitleSC>{t('public.profile.about')}</DetailsSectionTitleSC>
            {profile.bio}
          </ProfileBioSC>
          {
            layout === '1' && (
              <DetailsSC>
                <DetailsSectionSC>
                  <Gallery images={images} />
                </DetailsSectionSC>
              </DetailsSC>
            )
          }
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
            <DetailsSectionSC>
              <DetailsSectionTitleSC>{t('public.profile.tags')}</DetailsSectionTitleSC>
              <ul>
                {
                  profile?.tags?.map(tag => (
                    <DetailsSectionItemSC key={tag.id}>
                      {tag.title}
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
                  profile?.qualifications?.map(assoc => (
                    <DetailsSectionItemSC key={assoc.id}>
                      {assoc.qualification?.title ?? assoc.other}
                    </DetailsSectionItemSC>
                  ))
                }
              </ul>
            </DetailsSectionSC>
          </DetailsSC>
          {
            profile?.cv?.filename && (
              <DetailsSC>
                <DetailsSectionSC>
                  <DownloadCVSC
                    href={getDocUrl(profile.cv.filename)}
                    target="_blank"
                  >
                    <AttachFileIcon />
                    {t('public.profile.cv')}
                  </DownloadCVSC>
                </DetailsSectionSC>
              </DetailsSC>
            )
          }
        </MainSC>
        <AsideSC>
          <Sticky offset={layout === '1' ? 0 : -88}>
            {
              isSticky => (
                <CheckAvailabilityDesktopSC
                  isSticky={isSticky || layout === '1'}
                  id={profile.id}
                  from={from}
                  to={to}
                  availableDates={availableDates}
                  offer={offer}
                  requireApproval={profile.requireApproval}
                  onBook={onBook}
                  t={t}
                />
              )
            }
          </Sticky>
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
      </ContainerSC>
    </ProfileSC>
  );
};

BusinessProfile.propTypes = {
  profile: ProfileShape,
  userInfo: UserInfoShape,
  from: PropTypes.string,
  to: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  onBook: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfile.defaultProps = {
  profile: undefined,
  userInfo: undefined,
  from: undefined,
  to: undefined,
  offer: undefined,
};

export default BusinessProfile;
