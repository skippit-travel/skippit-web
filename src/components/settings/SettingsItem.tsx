import { ReactNode } from 'react';
import Link from 'components/general/link/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import styles from 'components/settings/SettingsItem.module.css';

type Props = {
  href: string;
  icon?: ReactNode;
  title: string;
  description?: string;
};

const SettingsItem = ({ href, icon, title, description }: Props) => (
  <Link href={href} className={styles.settingsItem}>
    <div className={styles.left}>
      { icon ?? null }
      <span className={styles.title}>{title}</span>
      <span className={styles.description}>{description}</span>
    </div>
    <NavigateNextIcon />
  </Link>
);

export default SettingsItem;
