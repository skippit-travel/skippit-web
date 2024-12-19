import useI18n from 'i18n/useI18n';
import { MouseEvent } from 'react';
import { useDropzone } from 'react-dropzone';
import Button from 'components/general/button';
import styles from 'components/settings/personal/UploadPhoto.module.scss';

const imagePlaceholder = '/img/image-placeholder.jpg';

type Props = {
  value?: string;
  placeholder?: string;
  onUpload: (acceptedFiles: File[]) => void;
  onDelete: (e: MouseEvent<HTMLButtonElement>) => void;
};

const UploadPhoto = ({ value, placeholder = imagePlaceholder, onUpload, onDelete }: Props) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop: onUpload,
    noDrag: false,
    noClick: true,
    multiple: false,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
  });

  return (
    <div {...getRootProps()} className={styles.container}>
      <input {...getInputProps()} />
      <img
        width={105}
        height={105}
        src={value ?? placeholder}
        alt={t('business.listing.profile.photo.alt')}
        className={styles.image}
      />
      <Button variant="contained" color="primary" onClick={open}>
        {t('business.listing.profile.photo.upload')}
      </Button>
      {
        value && (
          <Button variant="contained" color="secondary" onClick={onDelete}>
            {t('business.listing.profile.photo.delete')}
          </Button>
        )
      }
    </div>
  );
};

export default UploadPhoto;
