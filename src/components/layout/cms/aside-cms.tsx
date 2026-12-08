import ROUTES from 'utils/vars/routes';
import NavLink from 'components/general/link/nav-link';
import styles from 'components/layout/cms/aside-cms.module.scss';

const AsideCms = ({ className = '' }: { className: string }) => (
  <aside className={`${styles.aside} ${className}`}>
    <ul>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_LANGUAGES} className={styles.navLink}>Languages</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_COUNTRIES} className={styles.navLink}>Countries</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_REGIONS} className={styles.navLink}>Regions</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_LOCATIONS} className={styles.navLink}>Locations</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_AREAS} className={styles.navLink}>Areas</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_AREA_GROUPS} className={styles.navLink}>Area Groups</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_QUALIFICATIONS} className={styles.navLink}>Qualifications</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_TAGS} className={styles.navLink}>Tags</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_USERS} className={styles.navLink}>Users</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_EMAIL_TEMPLATES} className={styles.navLink}>Email templates</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.ADMIN_LISTINGS_SKIPPERS} className={styles.navLink}>Skippers</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_NEWSLETTER} className={styles.navLink}>Newsletter</NavLink></li>
      <li className={styles.menuItem}><NavLink activeClassName="active" href={ROUTES.CMS_SETTINGS} className={styles.navLink}>Settings</NavLink></li>
    </ul>
  </aside>
);

export default AsideCms;
