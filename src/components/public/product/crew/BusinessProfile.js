import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { getDocUrl } from 'utils/media-utils';
import Status from 'utils/vars/commons/Status';
import Sticky from 'components/general/Sticky';
import Rating from 'components/general/Rating';
import Link from 'components/general/link/Link';
import Divider from 'components/general/Divider';
import OfferShape from 'utils/shapes/OfferShape';
import { AttachFileIcon } from 'components/general/icons';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import { UserInfoShape } from 'utils/shapes/UserInfoShape';
import ProductMain from 'components/public/product/ProductMain';
import ProductAside from 'components/public/product/ProductAside';
import Typography from 'components/general/typography/Typography';
import ProductSection from 'components/public/product/ProductSection';
import ProductContainer from 'components/public/product/ProductContainer';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import BusinessProfileCheckAvailability from 'components/public/product/crew/BusinessProfileCheckAvailability';
import BusinessProfileCheckAvailabilityMobile from 'components/public/product/crew/BusinessProfileCheckAvailabilityMobile';
import styled from 'styled-components';
import React from "react";

const Gallery = dynamic(import('components/general/photo/Gallery'));

const LayoutLinkSC = styled(Link)`
  ${({ theme }) => theme.media.laptop`
    position: absolute;
    left: 50px;
  `}
`;
const ProfileSC = styled.div`
  width: 100%;
  ${({ $layout, theme }) => $layout === '2' && `
    display: flex;
    flex-direction: column;
    gap: ${theme.space.large};
  `}
`;
const CheckAvailabilityDesktopSC = styled(BusinessProfileCheckAvailability)`
  ${({ isSticky }) => isSticky && `
    position: fixed;
    top: ${props => props.theme.space.medium};
  `}
`;
const HeaderSC = styled(ProductSection)`
  ${({ theme }) => theme.media.laptop`
    display: flex;
    gap: ${props => props.theme.space.small};
  `}
`;
const PhotoSC = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 44px;
  ${({ theme }) => theme.media.laptop`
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
  ${({ theme }) => theme.media.laptop`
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
const DetailsSC = styled(ProductSection)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xxxlarge};
  ${({ theme }) => theme.media.tablet`
    flex-direction: row;
    gap: 0;
    justify-content: space-between;
  `}
`;
const DetailsSectionSC = styled.div`
  flex: 1 1 0;
`;
const ProfileBioSC = styled(ProductSection)`
  line-height: 1.5;
  word-break: break-word;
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

const BusinessProfile = ({ profile, userInfo, from, to, guests, availableDates, offer, onBook }) => {
  const { t } = useI18n();
  const router = useRouter();
  // const layout = router.query.layout ?? '1';
  const layout = '1'; // We decided to force layout 1 for the moment. There is a chance we change our mind later on.
  const images = profile?.galleryPhotos
    ?.filter(image => image.uploadType === UploadType.GALLERY) ?? [];
    // ?.map(image => image.medium) ?? [];

  if (!profile) return null;
  return (
    <ProfileSC $layout={layout}>
      {/*{*/}
      {/*  layout === '1' && (*/}
      {/*    <LayoutLinkSC href={{ pathname: router.pathname, query: { ...router.query, layout: 2 } }}>Try layout 2</LayoutLinkSC>*/}
      {/*  )*/}
      {/*}*/}
      {/*{*/}
      {/*  layout === '2' && (*/}
      {/*    <LayoutLinkSC href={{ pathname: router.pathname, query: { ...router.query, layout: 1 } }}>Try layout 1</LayoutLinkSC>*/}
      {/*  )*/}
      {/*}*/}
      {
        layout === '2' && (
          <Gallery images={images} />
        )
      }
      <ProductContainer>
        <ProductMain>
          <HeaderSC>
            <PhotoSC
              alt=""
              src={profile?.userPhoto?.small}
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
                    <span>{profile?.types?.map(type => t(`BusinessProfile.type.${type}`))}</span>
                  </InfoItemSC>
                  <InfoItemSC>
                    <span>{`${t('BusinessProfile.member.since')}:`}</span>
                    <span>{format(new Date(profile?.insertedAt), 'PP')}</span>
                  </InfoItemSC>
                  <InfoItemSC>
                    <span>Usually responds withing 5 hours</span>
                  </InfoItemSC>
                </InfoBottomLeftSC>
                <InfoBottomRightSC>
                  {
                    profile.completedTrips && (
                      <InfoItemSC>{t('BusinessProfile.completedTrips', { smart_count: profile.completedTrips })}</InfoItemSC>
                    )
                  }
                  {
                    !profile.completedTrips && (
                      <InfoItemSC>{t('BusinessProfile.newMember')}</InfoItemSC>
                    )
                  }
                  {
                    userInfo?.isViewerProfileOwner && (
                      <EditLinkSC href={profile.status === Status.DRAFT ? getSkipperListingUrl(profile.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(profile.id)}>
                        {t('BusinessProfile.edit')}
                      </EditLinkSC>
                    )
                  }
                </InfoBottomRightSC>
              </InfoBottomSC>
            </InfoSC>
          </HeaderSC>

          <Divider />

          <ProfileBioSC title={t('BusinessProfile.about')}>
            {profile.bio}
          </ProfileBioSC>

          {
            layout === '1' && (
              <>
                <Divider />

                <DetailsSC>
                  <DetailsSectionSC>
                    <Gallery images={images} />
                  </DetailsSectionSC>
                </DetailsSC>
              </>
            )
          }

          <Divider />

          <DetailsSC>
            <DetailsSectionSC>
              <DetailsSectionTitleSC>{t('BusinessProfile.speaks')}</DetailsSectionTitleSC>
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
              <DetailsSectionTitleSC>{t('BusinessProfile.licence-types')}</DetailsSectionTitleSC>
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
              <DetailsSectionTitleSC>{t('BusinessProfile.travels')}</DetailsSectionTitleSC>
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
              <DetailsSectionTitleSC>{t('BusinessProfile.tags')}</DetailsSectionTitleSC>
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

          <Divider />

          <DetailsSC>
            <DetailsSectionSC>
              <DetailsSectionTitleSC>{t('BusinessProfile.qualifications')}</DetailsSectionTitleSC>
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
              <>
                <Divider />

                <DetailsSC>
                  <DetailsSectionSC>
                    <DownloadCVSC
                      href={getDocUrl(profile.cv.filename)}
                      target="_blank"
                    >
                      <AttachFileIcon />
                      {t('BusinessProfile.cv')}
                    </DownloadCVSC>
                  </DetailsSectionSC>
                </DetailsSC>
              </>
            )
          }
        </ProductMain>
        <ProductAside>
          <Sticky offset={layout === '1' ? 0 : -88}>
            {
              isSticky => (
                <CheckAvailabilityDesktopSC
                  isSticky={isSticky || layout === '1'}
                  from={from}
                  to={to}
                  guests={guests}
                  availableDates={availableDates}
                  offer={offer}
                  requireApproval={profile.requireApproval}
                  onBook={onBook}
                />
              )
            }
          </Sticky>
          <BusinessProfileCheckAvailabilityMobile
            id={profile.id}
            from={from}
            to={to}
            guests={guests}
            availableDates={availableDates}
            offer={offer}
            requireApproval={profile.requireApproval}
            onBook={onBook}
          />
        </ProductAside>
      </ProductContainer>
    </ProfileSC>
  );
};

BusinessProfile.propTypes = {
  profile: ProfileShape,
  userInfo: UserInfoShape,
  from: PropTypes.string,
  to: PropTypes.string,
  guests: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  onBook: PropTypes.func.isRequired,
};

export default BusinessProfile;
