import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import { useDropzone } from 'react-dropzone';
import { ImageDef } from 'utils/shapes/general/image-shape';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import styles from 'components/general/photo/upload-gallery.module.scss';

type Props = {
  values: ImageDef[];
  onUpload: (files: File[]) => void;
  onDelete: (id: number) => void;
  disableEditing?: boolean;
};

const UploadGallery = ({ values, onUpload, onDelete, disableEditing = false }: Props) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps } = useDropzone({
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
          <Image width={200} height={200} alt={t('UploadGallery.alt', { index: index + 1 })} src={photo.small} className={styles.img} />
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

export default UploadGallery;
