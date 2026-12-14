import Link from 'next/link';
import Permission from 'auth/permission';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import LanguageSwitcher from 'components/layout/language-switcher';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import useCreateDraftYacht from 'hooks/listings/use-create-draft-yacht';

type Props = {
  isAuthenticated: boolean;
  authorities?: string[];
};

const linkClass = 'cursor-pointer text-sm text-muted no-underline hover:text-ink';

const Footer = ({ isAuthenticated = false, authorities = [] }: Props) => {
  const { t } = useI18n();
  const createDraftSkipper = useCreateDraftSkipper();
  const createDraftYacht = useCreateDraftYacht();
  return (
    <footer className="border-t border-line bg-white font-sans">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-12">
        <p className="text-sm text-muted">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href={ROUTES.LEGAL_PRIVACY} className={linkClass}>{t('footer.privacy')}</Link></li>
          <li><Link href={ROUTES.LEGAL_TERMS} className={linkClass}>{t('footer.terms')}</Link></li>
          <li><Link href={ROUTES.LEGAL_COOKIES} className={linkClass}>{t('footer.cookies')}</Link></li>
          {!authorities.includes(Permission.BUSINESS) && (
            <li>
              {isAuthenticated ? (
                <button type="button" onClick={createDraftSkipper} className={`${linkClass} font-sans`}>
                  {t('header.become.skipper')}
                </button>
              ) : (
                <Link href={ROUTES.REGISTER_SKIPPER} className={linkClass}>{t('header.become.skipper')}</Link>
              )}
            </li>
          )}
          {isAuthenticated && !authorities.includes(Permission.BUSINESS) && (
            <li>
              <button type="button" onClick={createDraftYacht} className={`${linkClass} font-sans`}>
                {t('header.list.yacht')}
              </button>
            </li>
          )}
          <li><LanguageSwitcher className={linkClass} /></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
