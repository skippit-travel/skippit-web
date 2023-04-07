'use client';

import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import Link from 'next/link';
// import Grid from '@mui/material/Grid';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import {useTranslations} from 'next-intl';
import styles from './Footer.module.css';

const Footer = ({ isAuthenticated = false, className = '' }) => {
  // const t = useTranslations('LayoutMainFooter');
  return (
    <footer className={`${styles.Footer} ${className}`}>
      <div className={styles.top}>
        <div className={styles.copyright}>© Skippit Ltd. 2020.</div>
        <div className={styles.socials}>
          <a href="https://www.facebook.com">
            <FacebookIcon fontSize="inherit" />
          </a>
          <a href="https://www.facebook.com">
            <InstagramIcon fontSize="inherit" />
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <ul className={styles.footerLinks}>
          <li>
            <Link href="/legal/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/legal/terms">Terms & Conditions</Link>
          </li>
          <li>
            <Link href="/legal/cookies">Cookie Policy</Link>
          </li>
          <li>
            <Link
              href={
                !isAuthenticated
                  ? ROUTES.REGISTER_SKIPPER
                  : ROUTES.BUSINESS_PROFILE_LISTING_LICENCE
              }
              legacyBehavior>
              {/*{t('header.become.skipper')}*/}
              Become a Skipper
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

// Footer.propTypes = {
//   isAuthenticated: PropTypes.bool.isRequired,
//   className: PropTypes.string,
//   t: PropTypes.func.isRequired,
// };

export default Footer;
