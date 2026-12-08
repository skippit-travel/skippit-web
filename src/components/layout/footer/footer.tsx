import Link from 'next/link';
import Permission from 'auth/permission';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import LinkButton from 'components/general/button/link-button';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import styles from 'components/layout/footer/footer.module.scss';

type Props = {
  isAuthenticated: boolean;
  authorities?: string[];
  className?: string;
};

const Footer = ({ isAuthenticated = false, authorities = [], className = '' }: Props) => {
  const { t } = useI18n();
  const createDraftSkipper = useCreateDraftSkipper();
  return (
    <footer className={`${styles.footer} ${className}`}>
      <div className={styles.left}>
        <div className={styles.copyright}>© Skippit Ltd. 2020.</div>
        <div className={styles.socials}>
          <a href="https://www.facebook.com" className={styles.socialLink}>
            <FacebookIcon fontSize="inherit" />
          </a>
          <a href="https://www.facebook.com" className={styles.socialLink}>
            <InstagramIcon fontSize="inherit" />
          </a>
        </div>
      </div>
      <div className={styles.right}>
        <ul className={styles.footerLinks}>
          <li>
            <Link href="/legal/privacy" className={styles.footerLink}>Privacy Policy</Link>
          </li>
          <li>
            <Link href="/legal/terms" className={styles.footerLink}>Terms & Conditions</Link>
          </li>
          <li>
            <Link href="/legal/cookies" className={styles.footerLink}>Cookie Policy</Link>
          </li>
          {
            (!isAuthenticated || !authorities.includes(Permission.BUSINESS)) && (
              <li>
                {isAuthenticated &&
                  <LinkButton onClick={createDraftSkipper}>
                    {t('header.become.skipper')}
                  </LinkButton>
                }
                {!isAuthenticated &&
                  <Link
                    passHref
                    style={{textDecoration: 'none'}}
                    href={ROUTES.REGISTER_SKIPPER}
                  >
                    {t('header.become.skipper')}
                  </Link>
                }
              </li>
            )
          }
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
