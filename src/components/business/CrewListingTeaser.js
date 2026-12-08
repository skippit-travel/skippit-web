import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import Link from 'next/link';
import StatusSwitch from 'components/general/StatusSwitch';
import Typography from 'components/general/typography/Typography';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import styles from 'components/business/CrewListingTeaser.module.scss';

const CrewListingTeaser = ({ status, name, userPhoto, edit, availability, preview, onChangeStatus, onDelete }) => {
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

CrewListingTeaser.propTypes = {
  status: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  userPhoto: PropTypes.string.isRequired,
  edit: PropTypes.string.isRequired,
  availability: PropTypes.string.isRequired,
  preview: PropTypes.string.isRequired,
  onChangeStatus: PropTypes.func,
  onDelete: PropTypes.func,
};

export default CrewListingTeaser;
