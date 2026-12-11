import Link from 'next/link';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';

const ITEMS = [
  { href: ROUTES.ADMIN_PANEL, label: 'admin.nav.dashboard' },
  { href: ROUTES.CMS_LANGUAGES, label: 'admin.nav.languages' },
  { href: ROUTES.CMS_COUNTRIES, label: 'admin.nav.countries' },
  { href: ROUTES.CMS_REGIONS, label: 'admin.nav.regions' },
  { href: ROUTES.CMS_LOCATIONS, label: 'admin.nav.locations' },
  { href: ROUTES.CMS_AREAS, label: 'admin.nav.areas' },
  { href: ROUTES.CMS_AREA_GROUPS, label: 'admin.nav.areaGroups' },
  { href: ROUTES.CMS_QUALIFICATIONS, label: 'admin.nav.qualifications' },
  { href: ROUTES.CMS_TAGS, label: 'admin.nav.tags' },
  { href: ROUTES.CMS_USERS, label: 'admin.nav.users' },
  { href: ROUTES.ADMIN_BOOKINGS, label: 'admin.nav.bookings' },
  { href: ROUTES.ADMIN_PAYOUTS, label: 'admin.nav.payouts' },
  { href: ROUTES.ADMIN_LISTINGS_SKIPPERS, label: 'admin.nav.skippers' },
  { href: ROUTES.CMS_EMAIL_TEMPLATES, label: 'admin.nav.emailTemplates' },
  { href: ROUTES.CMS_NEWSLETTER, label: 'admin.nav.newsletter' },
  { href: ROUTES.CMS_SETTINGS, label: 'admin.nav.settings' },
];

const AsideCms = () => {
  const { t } = useI18n();
  const { pathname } = useRouter();
  const isActive = (href: string) => pathname === href || (href !== ROUTES.ADMIN_PANEL && pathname.startsWith(`${href}/`));
  return (
    <nav aria-label={t('admin.nav.label')} className="overflow-x-auto border-b border-line px-4 py-3 sm:px-6 lg:w-60 lg:shrink-0 lg:overflow-visible lg:border-r lg:border-b-0 lg:px-4 lg:py-10">
      <ul className="m-0 flex list-none gap-1 p-0 lg:sticky lg:top-6 lg:flex-col">
        {ITEMS.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`block rounded-control px-3 py-2 text-[15px] whitespace-nowrap no-underline ${isActive(item.href) ? 'bg-tint font-semibold text-ink' : 'font-medium text-muted hover:bg-tint hover:text-ink'}`}
            >
              {t(item.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default AsideCms;
