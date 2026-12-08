import Image from 'next/image';
import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { useDropzone } from 'react-dropzone';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import styles from 'components/business/profile/crew-listing-identity-card-image-field.module.scss';

type Props = {
  title: string;
  updateFile: (acceptedFiles: File) => void;
};

const CrewListingIdentityCardImageField = ({ title, updateFile }: Props) => {
  const { t } = useI18n();
  const [blobUrl, setBlobUrl] = useState<string>();
  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
    onDrop: (acceptedFiles) => {
      updateFile(acceptedFiles[0]);
      setBlobUrl(URL.createObjectURL(acceptedFiles[0]));
    },
  });

  return (
    <div {...getRootProps()} className={`${styles.container} ${isDragActive ? styles.isDragActive : ''}`}>
      <input {...getInputProps()} />
      { blobUrl && <Image src={blobUrl} alt="qualification" width={50} height={50} className={styles.image} /> }
      { !blobUrl && <BadgeOutlinedIcon fontSize="large" /> }
      <div className={styles.description}>
        <span className={styles.descriptionTitle}>{title}</span>
        <span className={styles.descriptionExtensions}>{t('listing.crew.identity.card.extensions')}</span>
      </div>
      <button onClick={open} className={styles.uploadButton}>
        <FileUploadOutlinedIcon fontSize="small" />
        Upload
      </button>
    </div>
  );
};

export default CrewListingIdentityCardImageField;
