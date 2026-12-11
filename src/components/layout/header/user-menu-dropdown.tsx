import Link from 'next/link';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { CircleUser, LayoutDashboard, LogOut, Mail, Menu, Sailboat, Settings, ShieldCheck } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';
import UnreadBadge from 'components/general/unread-badge';
import { menuContentClass, menuItemClass } from 'components/general/menu/menu-class';

type Props = {
  authorities?: string[];
  unreadCount: number;
  onLogout: () => void;
};

const UserMenuDropdown = ({ authorities = [], unreadCount, onLogout }: Props) => {
  const { t } = useI18n();
  const links = [
    authorities.includes(Permission.ADMIN) && { href: ROUTES.ADMIN_PANEL, label: t('header.user.menu.admin'), Icon: ShieldCheck },
    authorities.includes(Permission.BUSINESS) && { href: ROUTES.BUSINESS_DASHBOARD, label: t('header.user.menu.dashboard'), Icon: LayoutDashboard },
    { href: ROUTES.MESSAGES, label: t('header.user.menu.messages'), Icon: Mail, unread: unreadCount },
    { href: ROUTES.TRIPS, label: t('header.user.menu.trips'), Icon: Sailboat },
    { href: ROUTES.SETTINGS, label: t('header.user.menu.settings'), Icon: Settings },
  ].filter(link => !!link);

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={unreadCount ? t('header.unread', { label: t('header.user.menu.open'), smart_count: unreadCount }) : t('header.user.menu.open')}
        className="relative flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-1.5 pl-3 text-ink hover:shadow-sm data-[state=open]:shadow-sm"
      >
        <Menu className="size-[18px]" aria-hidden />
        <CircleUser className="size-7" strokeWidth={1.5} aria-hidden />
        <UnreadBadge count={unreadCount} className="absolute -top-1.5 -right-1.5" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={8} className={menuContentClass}>
          {links.map(({ href, label, Icon, unread = 0 }) => (
            <DropdownMenu.Item key={href} asChild>
              <Link href={href} aria-label={unread ? t('header.unread', { label, smart_count: unread }) : undefined} className={menuItemClass}>
                <Icon className="size-[18px] text-muted" aria-hidden />
                {label}
                <UnreadBadge count={unread} className="ml-auto" />
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1.5 h-px bg-line" />
          <DropdownMenu.Item onSelect={onLogout} className={menuItemClass}>
            <LogOut className="size-[18px] text-muted" aria-hidden />
            {t('header.user.menu.logout')}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default UserMenuDropdown;
