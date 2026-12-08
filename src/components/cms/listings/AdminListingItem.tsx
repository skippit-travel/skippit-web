import type { ReactNode } from 'react';
import styles from 'components/cms/listings/AdminListingItem.module.scss';

const AdminListingItem = ({ label, value }: { label: string; value?: ReactNode }) => (
  <div className={styles.item}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </div>
);


export default AdminListingItem;
