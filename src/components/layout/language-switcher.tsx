import type { MouseEvent } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import saveLanguage from 'actions/save-language';
import { localizedPath } from 'utils/url-helpers';
import { trackLoading } from 'components/general/loading/loading-store';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const LanguageSwitcher = ({ className }: { className: string }) => {
  const { asPath } = useRouter();
  const { locale } = useI18n();
  const other = locale === 'en' ? 'el' : 'en';

  const onSwitch = async (event: MouseEvent<HTMLAnchorElement>) => {
    const { href } = event.currentTarget;
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey;
    if (!opensElsewhere) event.preventDefault();
    document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
    await trackLoading(saveLanguage(other));
    // not router.push: the map script, the payment form and fetched data keep the old language until the page loads anew
    if (!opensElsewhere) window.location.assign(href);
  };

  return (
    <a href={localizedPath(asPath, other)} hrefLang={other} lang={other} onClick={onSwitch} className={className}>
      {other === 'el' ? 'Ελληνικά' : 'English'}
    </a>
  );
};

export default LanguageSwitcher;
