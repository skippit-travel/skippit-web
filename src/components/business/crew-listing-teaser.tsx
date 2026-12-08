import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import Link from 'next/link';
import StatusSwitch from 'components/general/status-switch';
import Typography from '@mui/material/Typography';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import Status from 'utils/vars/commons/status';
import styles from 'components/business/crew-listing-teaser.module.scss';

type Props = {
  status: Status;
  name: string;
  userPhoto: string;
  edit: string;
  availability: string;
  preview: string;
  onChangeStatus: (status: Status) => void;
  onDelete: () => void;
};

const CrewListingTeaser = ({ status, name, userPhoto, edit, availability, preview, onChangeStatus, onDelete }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.listingItem}>
      <div className={styles.top}>
        <Image width={80} height={80} src={userPhoto} alt={t('CrewListingTeaser.user-photo-alt')} className={styles.userPhoto} />
        <div className={styles.topRight}>
          <Typography variant="h5">{name}</Typography>
          <StatusSwitch status={status} onChange={onChangeStatus} className={styles.statusSwitch} />
        </div>
      </div>
      <div className={styles.bottom}>
        <Link href={edit} className={styles.actionLink}>
          <EditIcon className={styles.actionIcon} />
          {t('CrewListingTeaser.edit')}
        </Link>
        <Link href={availability} className={styles.actionLink}>
          <EventAvailableIcon className={styles.actionIcon} />
          {t('CrewListingTeaser.availability')}
        </Link>
        <Link href={preview} target="_blank" className={styles.actionLink}>
          <RemoveRedEyeIcon className={styles.actionIcon} />
          {t('CrewListingTeaser.preview')}
        </Link>
        <button onClick={onDelete} className={`${styles.actionLink} ${styles.delete}`}>
          <DeleteIcon className={styles.actionIcon} />
          {t('CrewListingTeaser.delete')}
        </button>
      </div>
    </div>
  );
};


export default CrewListingTeaser;
