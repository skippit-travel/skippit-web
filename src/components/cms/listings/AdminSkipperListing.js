import Image from 'next/image';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import Lightbox from 'react-image-lightbox';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import Typography from 'components/general/typography/Typography';
import AdminListingItem from 'components/cms/listings/AdminListingItem';
import { transformImage, transformImages } from 'utils/transform/transform-image';
import 'react-image-lightbox/style.css';
import styles from 'components/cms/listings/AdminSkipperListing.module.css';

const AdminSkipperListing = ({ skipper }) => {
  const { t } = useI18n();
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(-1);
  const userPhoto = transformImage(skipper?.userPhoto, 'Profile');
  const galleryPhotos = transformImages(skipper?.galleryPhotos);
  return (
    <div>
      <Typography variant="h3" className={styles.title}>
        {t('AdminSkipperListing.title')}
      </Typography>
      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step1')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.firstName')} value={skipper.firstName} />
        <AdminListingItem label={t('AdminSkipperListing.lastName')} value={skipper.lastName} />
        <AdminListingItem label={t('AdminSkipperListing.dob')} value={skipper.birthday} />
        <AdminListingItem label={t('AdminSkipperListing.mobile')} value={skipper.phone.value} />
        <AdminListingItem label={t('AdminSkipperListing.languages')} value={skipper.languages.map(lang => t(lang.code)).join(', ')} />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step2')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.bio')} value={skipper.bio} />
        <AdminListingItem label={t('AdminSkipperListing.areaGroups')} value={skipper.areaGroups.map(group => t(group.code)).join(', ')} />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step3')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.licenceTypes')} value={skipper.licenceTypes.map(type => t(type)).join(', ')} />
        <AdminListingItem
          label={t('AdminSkipperListing.qualifications')}
          value={skipper.qualifications.map(qual => t(qual.qualification.title)).join(', ')}
        />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step4')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.companyRegisteredName')} value={skipper.company.registeredName} />
        <AdminListingItem label={t('AdminSkipperListing.companyBrandName')} value={skipper.company.brandName} />
        <AdminListingItem label={t('AdminSkipperListing.companyCountry')} value={skipper.company.country.name} />
        <AdminListingItem label={t('AdminSkipperListing.companyState')} value={skipper.company.state} />
        <AdminListingItem label={t('AdminSkipperListing.companyCity')} value={skipper.company.city} />
        <AdminListingItem label={t('AdminSkipperListing.companyZip')} value={skipper.company.zip} />
        <AdminListingItem label={t('AdminSkipperListing.companyMainAddress')} value={skipper.company.address} />
        <AdminListingItem label={t('AdminSkipperListing.companySecondaryAddress')} value={skipper.company.address2} />
        <AdminListingItem label={t('AdminSkipperListing.companyPhone')} value={skipper.company.phone.value} />
        <AdminListingItem label={t('AdminSkipperListing.companyEmail')} value={skipper.company.email} />
        <AdminListingItem label={t('AdminSkipperListing.companyWebsite')} value={skipper.company.website} />
        <AdminListingItem label={t('AdminSkipperListing.companyVatCode')} value={skipper.company.vatCode} />
        <AdminListingItem label={t('AdminSkipperListing.companyVatNumber')} value={skipper.company.vatNumber} />
        <AdminListingItem label={t('AdminSkipperListing.companyDirectorName')} value={skipper.company.directorName} />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.media')}
      </Typography>
      <div className={styles.step}>
        <Typography variant="h4" color="textSecondary">
          {t('AdminSkipperListing.profilePhoto')}
        </Typography>
        {userPhoto && (
          <button type="button" onClick={() => setIsUserOpen(true)} className={styles.imageButton}>
            <Image width={150} height={150} src={userPhoto.small} alt={userPhoto.alt} className={styles.image} />
          </button>
        )}
        {isUserOpen && (
          <Lightbox
            enableZoom={false}
            imagePadding={70}
            mainSrc={userPhoto.original}
            // nextSrc={images[(index + 1) % images.length].original}
            // prevSrc={images[(index + images.length - 1) % images.length].original}
            onCloseRequest={() => setIsUserOpen(false)}
            // onMovePrevRequest={goTo((index + images.length - 1) % images.length)}
            // onMoveNextRequest={goTo((index + 1) % images.length)}
          />
        )}

        <Typography variant="h4" color="textSecondary">
          {t('AdminSkipperListing.gallery')}
        </Typography>
        <div className={styles.gallery}>
          {galleryPhotos?.map((photo, index) => (
            <button key={photo.id} type="button" onClick={() => setIsGalleryOpen(index)} className={styles.imageButton}>
              <Image width={150} height={150} src={photo.small} alt={photo.alt} className={styles.image} />
            </button>
          ))}
        </div>
        {isGalleryOpen > -1 && (
          <Lightbox
            enableZoom={false}
            imagePadding={70}
            mainSrc={galleryPhotos[isGalleryOpen].original}
            nextSrc={galleryPhotos[(isGalleryOpen + 1) % galleryPhotos.length].original}
            prevSrc={galleryPhotos[(isGalleryOpen + galleryPhotos.length - 1) % galleryPhotos.length].original}
            onCloseRequest={() => setIsGalleryOpen(-1)}
            onMovePrevRequest={() => setIsGalleryOpen((isGalleryOpen + galleryPhotos.length - 1) % galleryPhotos.length)}
            onMoveNextRequest={() => setIsGalleryOpen((isGalleryOpen + 1) % galleryPhotos.length)}
          />
        )}
      </div>
    </div>
  );
};

AdminSkipperListing.propTypes = {
  skipper: ProfileShape.isRequired,
};

export default AdminSkipperListing;
