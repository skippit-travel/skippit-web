import PropTypes from 'prop-types';
import styles from 'components/cms/listings/AdminListingItem.module.scss';

const AdminListingItem = ({ label, value }) => (
  <div className={styles.item}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </div>
);

AdminListingItem.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string
};

export default AdminListingItem;
