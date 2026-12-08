import Image from 'next/image';
import CloseIcon from '@mui/icons-material/Close';
import styles from 'components/business/profile/qualifications/qualification-item.module.scss';

type Props = {
  title: string;
  photo: string;
  onRemove: () => void;
  className?: string;
};

const QualificationItem = ({ title, photo, onRemove, className = '' }: Props) => (
  <div className={`${styles.qualificationItem} ${className}`}>
    <Image src={photo} alt="qualification" width={50} height={50} className={styles.uploadImage} />
    <span className={styles.text}>{title}</span>
    <button
      type="button"
      onClick={onRemove}
      className={styles.deleteItem}
    >
      <CloseIcon className={styles.closeIcon} />
    </button>
  </div>
);

export default QualificationItem;
