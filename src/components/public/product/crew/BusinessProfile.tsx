import Image from 'next/image';
import dynamic from 'next/dynamic';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/Product';
import Status from 'utils/vars/commons/Status';
import Sticky from 'components/general/Sticky';
import Rating from 'components/general/Rating';
import Link from 'components/general/link/Link';
import Divider from 'components/general/Divider';
import { OfferDef } from 'utils/shapes/OfferShape';
import { MeInfoDef } from 'utils/shapes/MeInfoShape';
import SkipperDef from 'utils/shapes/product/SkipperDef';
import { AttachFileIcon } from 'components/general/icons';
import { UploadType } from 'utils/vars/commons/file-vars';
import ProductMain from 'components/public/product/ProductMain';
import ProductAside from 'components/public/product/ProductAside';
import Typography from 'components/general/typography/Typography';
import ProductSection from 'components/public/product/ProductSection';
import { getDocUrl, getUserPlaceholderImage } from 'utils/media-utils';
import ProductContainer from 'components/public/product/ProductContainer';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import ProductAvailabilityWidget from 'components/public/product/ProductAvailabilityWidget';
import ProductAvailabilityWidgetMobile from 'components/public/product/ProductAvailabilityWidgetMobile';
import styles from 'components/public/product/crew/BusinessProfile.module.scss';

const Gallery = dynamic(import('components/general/photo/Gallery'));

type Props = {
  profile?: SkipperDef;
  meInfo?: MeInfoDef;
  from?: string;
  to?: string;
  departure: string;
  guests: number | '';
  availableDates: Array<Date>;
  locations: { label: string; value: number }[];
  offer?: OfferDef | null;
  onBook: (offer?: OfferDef) => void;
};

const BusinessProfile = ({ profile, meInfo, from, to, departure, guests, availableDates, locations, offer, onBook }: Props) => {
  const { t } = useI18n();
  const images = profile?.galleryPhotos?.filter(image => image.uploadType === UploadType.GALLERY) ?? [];
  const userPhoto = profile?.user?.photo?.small ?? getUserPlaceholderImage();

  if (!profile) return null;
  return (
    <div className={styles.profile}>
      <ProductContainer>
        <ProductMain>
          <ProductSection className={styles.header}>
            <Image width={200} height={200} alt="" src={userPhoto} className={styles.photo} />
            <div className={styles.info}>
              <div className={styles.infoTop}>
                <Typography variant="h1" className={styles.name}>
                  {profile.name}
                </Typography>
                <Rating score={4.9} totalReviews={345} />
              </div>
              <div className={styles.infoBottom}>
                <div className={styles.infoBottomLeft}>
                  <div className={styles.infoItem}>
                    <span>{profile?.types?.map(type => t(`BusinessProfile.type.${type}`))}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span>{`${t('BusinessProfile.member.since')}:`}</span>
                    <span>{format(new Date(profile?.insertedAt), 'PP')}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span>Usually responds withing 5 hours</span>
                  </div>
                </div>
                <div className={styles.infoBottomRight}>
                  {Boolean(profile.completedTrips) && (
                    <div className={styles.infoItem}>{t('BusinessProfile.completedTrips', { smart_count: profile.completedTrips })}</div>
                  )}
                  {!profile.completedTrips && <div className={styles.infoItem}>{t('BusinessProfile.newMember')}</div>}
                  {meInfo?.isOwner && (
                    <Link
                      href={
                        profile.status === Status.DRAFT ? getSkipperListingUrl(profile.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(profile.id)
                      }
                      className={styles.editLink}
                    >
                      {t('BusinessProfile.edit')}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </ProductSection>

          <Divider />

          <ProductSection title={t('BusinessProfile.about')} className={styles.bio}>
            {profile.bio}
          </ProductSection>

          <Divider />

          <ProductSection className={styles.details}>
            <div className={styles.detailsSection}>
              <Gallery images={images} />
            </div>
          </ProductSection>

          <Divider />

          <ProductSection className={styles.details}>
            <div className={styles.detailsSection}>
              <Typography variant="h3" className={styles.detailsSectionTitle}>
                {t('BusinessProfile.speaks')}
              </Typography>
              <ul>
                {profile?.languages?.map(language => (
                  <li key={language.id} className={styles.detailsSectionItem}>
                    {language.description}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.detailsSection}>
              <Typography variant="h3" className={styles.detailsSectionTitle}>
                {t('BusinessProfile.licence-types')}
              </Typography>
              <ul>
                {profile?.licenceTypes?.map(type => (
                  <li key={type} className={styles.detailsSectionItem}>
                    {t(type)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.detailsSection}>
              <Typography variant="h3" className={styles.detailsSectionTitle}>
                {t('BusinessProfile.travels')}
              </Typography>
              <ul>
                {profile?.areaGroups?.map(areaGroup => (
                  <li key={areaGroup.id} className={styles.detailsSectionItem}>
                    {t(areaGroup.code)}
                  </li>
                ))}
              </ul>
            </div>
            {/*<div className={styles.detailsSection}>*/}
            {/*  <Typography variant="h3" className={styles.detailsSectionTitle}>{t('BusinessProfile.tags')}</Typography>*/}
            {/*  <ul>*/}
            {/*    {*/}
            {/*      profile?.tags?.map(tag => (*/}
            {/*        <li key={tag.id} className={styles.detailsSectionItem}>*/}
            {/*          {tag.title}*/}
            {/*        </li>*/}
            {/*      ))*/}
            {/*    }*/}
            {/*  </ul>*/}
            {/*</div>*/}
          </ProductSection>

          <Divider />

          <ProductSection className={styles.details}>
            <div className={styles.detailsSection}>
              <Typography variant="h3" className={styles.qualifications}>
                {t('BusinessProfile.qualifications')}
              </Typography>
              <ul>
                {profile?.qualifications?.map(assoc => (
                  <li key={assoc.id} className={styles.detailsSectionItem}>
                    {assoc.qualification?.title ?? assoc.other}
                  </li>
                ))}
              </ul>
            </div>
          </ProductSection>

          {profile?.cv?.filename && (
            <>
              <Divider />

              <ProductSection className={styles.details}>
                <div className={styles.detailsSection}>
                  <a href={getDocUrl(profile.cv.filename)} target="_blank" className={styles.downloadCV}>
                    <AttachFileIcon />
                    {t('BusinessProfile.cv')}
                  </a>
                </div>
              </ProductSection>
            </>
          )}
        </ProductMain>
        <ProductAside>
          <Sticky offset={0}>
            {(isSticky: boolean) => (
              <ProductAvailabilityWidget
                type={Product.SKIPPER}
                from={from}
                to={to}
                departure={departure}
                guests={guests}
                availableDates={availableDates}
                locations={locations}
                offer={offer}
                meInfo={meInfo}
                onBook={onBook}
                className={`${styles.availabilityDesktop} isSticky`}
              />
            )}
          </Sticky>
          <ProductAvailabilityWidgetMobile
            id={profile.id}
            from={from}
            to={to}
            availableDates={availableDates}
            offer={offer}
            meInfo={meInfo}
            onBook={onBook}
          />
        </ProductAside>
      </ProductContainer>
    </div>
  );
};

export default BusinessProfile;
