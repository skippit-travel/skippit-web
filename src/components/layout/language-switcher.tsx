import Link from 'next/link';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import saveLanguage from 'actions/save-language';
import { useAuthenticated } from 'auth/auth-store';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const LanguageSwitcher = ({ className }: { className: string }) => {
  const { asPath } = useRouter();
  const { locale } = useI18n();
  const { isAuthenticated } = useAuthenticated();
  const other = locale === 'en' ? 'el' : 'en';

  const onSwitch = () => {
    document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
    if (isAuthenticated) saveLanguage(other);
  };

  return (
    <Link href={asPath} locale={other} hrefLang={other} lang={other} scroll={false} onClick={onSwitch} className={className}>
      {other === 'el' ? 'Ελληνικά' : 'English'}
    </Link>
  );
};

export default LanguageSwitcher;
