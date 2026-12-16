import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck, LayoutDashboard, List, Mail } from 'lucide-react';
import Permission from 'auth/permission';
import useI18n from 'i18n/use-i18n';
import useLogout from 'hooks/auth/use-logout';
import useUnreadCount from 'hooks/messaging/use-unread-count';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import useCreateDraftYacht from 'hooks/listings/use-create-draft-yacht';
import ROUTES from 'utils/vars/routes';
import UnreadBadge from 'components/general/unread-badge';
import SignUpModal from 'components/auth/register/sign-up-modal';
import LanguageSwitcher from 'components/layout/language-switcher';
import UserMenuDropdown from 'components/layout/header/user-menu-dropdown';

type Props = {
  isAuthenticated: boolean;
  authorities?: string[];
  isBusinessView?: boolean;
  initialized: boolean;
};

const navLinkClass = 'flex items-center font-sans gap-2 rounded-control px-2 py-2 text-sm font-bold sm:px-3.5 sm:text-[15px] text-ink no-underline hover:bg-ink/5';

const Header = ({ isAuthenticated = false, authorities = [], isBusinessView = false, initialized }: Props) => {
  const { t } = useI18n();
  const logout = useLogout();
  const pathname = usePathname() ?? '';
  const createDraftSkipper = useCreateDraftSkipper();
  const createDraftYacht = useCreateDraftYacht();
  const unreadCount = useUnreadCount(isAuthenticated);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const isBusiness = authorities.includes(Permission.BUSINESS);
  const showBusinessNav = isBusiness && isBusinessView;

  const businessLinks = [
    { href: ROUTES.BUSINESS_DASHBOARD, label: t('Header.dashboard'), Icon: LayoutDashboard },
    { href: ROUTES.BUSINESS_MESSAGES, label: t('Header.messages'), Icon: Mail, unread: unreadCount },
    { href: ROUTES.BUSINESS_LISTINGS, label: t('Header.listings'), Icon: List },
    { href: ROUTES.BUSINESS_BOOKINGS, label: t('Header.bookings'), Icon: CalendarCheck },
  ];

  return (
    <header className="border-b border-line bg-white font-sans">
      <div className="mx-auto flex h-[76px] max-w-page items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-12">
        <Link href={ROUTES.HOME} className="flex shrink-0">
          {showBusinessNav && <Image src="/img/logo-mark.svg" alt="Skippit" width={42} height={32} priority className="sm:hidden" />}
          <Image src="/img/logo.svg" alt="Skippit" width={143} height={32} priority className={showBusinessNav ? 'hidden sm:block' : 'w-28 sm:w-[143px]'} />
        </Link>
        {showBusinessNav && (
          <nav className="flex items-center sm:gap-1">
            {businessLinks.map(({ href, label, Icon, unread = 0 }) => (
              <Link
                key={href}
                href={href}
                aria-label={unread ? t('header.unread', { label, smart_count: unread }) : label}
                aria-current={pathname.startsWith(href) ? 'page' : undefined}
                className={`${navLinkClass} aria-[current=page]:bg-tint`}
              >
                <span className="relative">
                  <Icon className="size-[18px]" aria-hidden />
                  <UnreadBadge count={unread} className="absolute -top-3 -right-1.5" />
                </span>
                <span className="hidden md:inline">{label}</span>
              </Link>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-1.5">
          <LanguageSwitcher className={`${navLinkClass} hidden lg:flex`} />
          {initialized && !isBusiness && (
            isAuthenticated ? (
              <>
                <button type="button" onClick={createDraftYacht} className={`${navLinkClass} hidden cursor-pointer lg:flex`}>
                  {t('header.list.yacht')}
                </button>
                <button type="button" onClick={createDraftSkipper} className={`${navLinkClass} hidden cursor-pointer lg:flex`}>
                  {t('header.become.skipper')}
                </button>
              </>
            ) : (
              <Link href={ROUTES.REGISTER_SKIPPER} className={`${navLinkClass} hidden lg:flex`}>
                {t('header.become.skipper')}
              </Link>
            )
          )}
          {!initialized ? (
            <span className="h-10 w-20" aria-hidden />
          ) : isAuthenticated ? (
            <UserMenuDropdown authorities={authorities} unreadCount={unreadCount} onLogout={logout} />
          ) : (
            <>
              <Link href={ROUTES.AUTH_LOGIN} className={navLinkClass}>
                {t('header.login')}
              </Link>
              <button
                type="button"
                onClick={() => setSignUpOpen(true)}
                className={`${navLinkClass} cursor-pointer border border-line hover:border-ink`}
              >
                {t('header.register')}
              </button>
            </>
          )}
        </div>
      </div>
      <SignUpModal visible={signUpOpen} handleClose={() => setSignUpOpen(false)} />
    </header>
  );
};

export default Header;
