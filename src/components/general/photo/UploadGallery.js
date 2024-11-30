import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useDropzone } from 'react-dropzone';
import { AddIcon, CloseIcon } from 'components/general/icons';
import styles from 'components/general/photo/UploadGallery.module.css';

const UploadGallery = ({ values, onUpload, onDelete, disableEditing = false }) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
    onDrop: onUpload,
  });
  return (
    <div className={styles.wrapper}>
      {values.map((photo, index) => (
        <div key={photo.id} className={styles.photo}>
          <img alt={t('UploadGallery.alt', { index: index + 1 })} src={photo.small} className={styles.img} />
          {!disableEditing && (
            <button type="button" onClick={() => onDelete(photo.id)} className={styles.delete}>
              <CloseIcon className={styles.deleteIcon} />
            </button>
          )}
        </div>
      ))}
      {!disableEditing && (
        <div {...getRootProps()} className={styles.add}>
          <input {...getInputProps()} />
          <AddIcon />
          {t('UploadGallery.add')}
        </div>
      )}
    </div>
  );
};

UploadGallery.propTypes = {
  values: PropTypes.array.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  disableEditing: PropTypes.bool,
};

export default UploadGallery;
