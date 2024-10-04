import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import Lightbox from 'react-image-lightbox';
import { useCallback, useState } from 'react';
import Status from 'utils/vars/commons/Status';
import Button from 'components/general/button';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import Typography from 'components/general/typography/Typography';
import AdminListingItem from 'components/cms/listings/AdminListingItem';
import QualificationItem from 'components/cms/listings/QualificationItem';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import 'react-image-lightbox/style.css';
import styles from 'components/cms/listings/AdminSkipperListing.module.css';

const AdminSkipperListing = ({ skipper, changeStatus }) => {
  const { t } = useI18n();
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(-1);
  const [idPhotoIndex, setIdPhotoIndex] = useState(-1);
  // const userPhoto = transformImage(skipper?.userPhoto, 'Profile');
  // const galleryPhotos = transformImages(skipper?.galleryPhotos);
  // const idPhotos = transformImages(skipper?.idPhotos);
  const userPhoto = skipper?.userPhoto;
  const galleryPhotos = skipper?.galleryPhotos;
  const idPhotos = skipper?.idPhotos;

  const handleApprove = useCallback(() => {
    showConfirmationModal({
      message: t('AdminSkipperListing.confirm.message'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => changeStatus(skipper?.id, Status.ACTIVE))
      .catch(() => {});
  }, [skipper?.id, changeStatus, t]);

  const handleReject = useCallback(() => {
    showConfirmationModal({
      message: t('AdminSkipperListing.reject.message'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => changeStatus(skipper?.id, Status.REJECTED))
      .catch(() => {});
  }, [skipper?.id, changeStatus, t]);

  return (
    <div>
      <header className={styles.header}>
        <Typography variant="h3">
          {t('AdminSkipperListing.title')}
          &nbsp;
          <i className={styles.status}>({skipper.status})</i>
        </Typography>
        {skipper.status === Status.PENDING && (
          <div className={styles.actions}>
            <Button color="error" variant="outlined" onClick={handleReject}>
              Reject
            </Button>
            <Button color="success" variant="contained" onClick={handleApprove}>
              Approve
            </Button>
          </div>
        )}
      </header>
      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step1')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.firstName')} value={skipper.firstName} />
        <AdminListingItem label={t('AdminSkipperListing.lastName')} value={skipper.lastName} />
        <AdminListingItem label={t('AdminSkipperListing.dob')} value={skipper.birthday} />
        <AdminListingItem label={t('AdminSkipperListing.mobile')} value={skipper.phone.value} />
        <AdminListingItem label={t('AdminSkipperListing.languages')} value={skipper.languages?.map(lang => t(lang.code))?.join(', ')} />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step2')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.bio')} value={skipper.bio} />
        <AdminListingItem label={t('AdminSkipperListing.areaGroups')} value={skipper.areaGroups?.map(group => t(group.code))?.join(', ')} />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step3')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.licenceTypes')} value={skipper.licenceTypes?.map(type => t(type))?.join(', ')} />
        <AdminListingItem
          label={t('AdminSkipperListing.qualifications')}
          value={skipper.qualifications?.map(qual => (
            <QualificationItem key={qual.id} image={qual.photo} title={t(qual.qualification.title)} />
          ))}
        />
      </div>

      <Typography variant="h3" color="textSecondary">
        {t('AdminSkipperListing.step4')}
      </Typography>
      <div className={styles.step}>
        <AdminListingItem label={t('AdminSkipperListing.companyRegisteredName')} value={skipper.company?.registeredName} />
        <AdminListingItem label={t('AdminSkipperListing.companyBrandName')} value={skipper.company?.brandName} />
        <AdminListingItem label={t('AdminSkipperListing.companyCountry')} value={skipper.company?.country.name} />
        <AdminListingItem label={t('AdminSkipperListing.companyState')} value={skipper.company?.state} />
        <AdminListingItem label={t('AdminSkipperListing.companyCity')} value={skipper.company?.city} />
        <AdminListingItem label={t('AdminSkipperListing.companyZip')} value={skipper.company?.zip} />
        <AdminListingItem label={t('AdminSkipperListing.companyMainAddress')} value={skipper.company?.address} />
        <AdminListingItem label={t('AdminSkipperListing.companySecondaryAddress')} value={skipper.company?.address2} />
        <AdminListingItem label={t('AdminSkipperListing.companyPhone')} value={skipper.company?.phone.value} />
        <AdminListingItem label={t('AdminSkipperListing.companyEmail')} value={skipper.company?.email} />
        <AdminListingItem label={t('AdminSkipperListing.companyWebsite')} value={skipper.company?.website} />
        <AdminListingItem label={t('AdminSkipperListing.companyVatCode')} value={skipper.company?.vatCode} />
        <AdminListingItem label={t('AdminSkipperListing.companyVatNumber')} value={skipper.company?.vatNumber} />
        <AdminListingItem label={t('AdminSkipperListing.companyDirectorName')} value={skipper.company?.directorName} />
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
            <Image width={150} height={150} src={userPhoto.small} alt="Skipper" className={styles.image} />
          </button>
        )}
        {isUserOpen && <Lightbox enableZoom={false} imagePadding={70} mainSrc={userPhoto.original} onCloseRequest={() => setIsUserOpen(false)} />}

        <Typography variant="h4" color="textSecondary">
          {t('AdminSkipperListing.gallery')}
        </Typography>
        <div className={styles.gallery}>
          {galleryPhotos?.map((photo, index) => (
            <button key={photo.id} type="button" onClick={() => setGalleryIndex(index)} className={styles.imageButton}>
              <Image width={150} height={150} src={photo.small} alt={photo.alt} className={styles.image} />
            </button>
          ))}
        </div>
        {galleryIndex > -1 && (
          <Lightbox
            enableZoom={false}
            imagePadding={70}
            mainSrc={galleryPhotos[galleryIndex].original}
            nextSrc={galleryPhotos[(galleryIndex + 1) % galleryPhotos.length].original}
            prevSrc={galleryPhotos[(galleryIndex + galleryPhotos.length - 1) % galleryPhotos.length].original}
            onCloseRequest={() => setGalleryIndex(-1)}
            onMovePrevRequest={() => setGalleryIndex((galleryIndex + galleryPhotos.length - 1) % galleryPhotos.length)}
            onMoveNextRequest={() => setGalleryIndex((galleryIndex + 1) % galleryPhotos.length)}
          />
        )}

        <Typography variant="h4" color="textSecondary">
          {t('AdminSkipperListing.id')}
        </Typography>
        <div className={styles.gallery}>
          {idPhotos?.map((photo, index) => (
            <button key={photo.id} type="button" onClick={() => setIdPhotoIndex(index)} className={styles.imageButton}>
              <Image width={150} height={150} src={photo.small} alt={photo.alt} className={styles.image} />
            </button>
          ))}
        </div>
        {idPhotoIndex > -1 && (
          <Lightbox
            enableZoom={false}
            imagePadding={70}
            mainSrc={idPhotos[idPhotoIndex].original}
            nextSrc={idPhotos[(idPhotoIndex + 1) % idPhotos.length].original}
            prevSrc={idPhotos[(idPhotoIndex + idPhotos.length - 1) % idPhotos.length].original}
            onCloseRequest={() => setIdPhotoIndex(-1)}
            onMovePrevRequest={() => setIdPhotoIndex((idPhotoIndex + idPhotos.length - 1) % idPhotos.length)}
            onMoveNextRequest={() => setIdPhotoIndex((idPhotoIndex + 1) % idPhotos.length)}
          />
        )}
      </div>
    </div>
  );
};

AdminSkipperListing.propTypes = {
  skipper: ProfileShape.isRequired,
  changeStatus: PropTypes.func.isRequired,
};

export default AdminSkipperListing;
