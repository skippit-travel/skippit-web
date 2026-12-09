import Link from 'next/link';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { CircleUser, LayoutDashboard, LogOut, Mail, Menu, Sailboat, Settings, ShieldCheck } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';

type Props = {
  authorities?: string[];
  onLogout: () => void;
};

const itemClass =
  'flex cursor-pointer items-center gap-3 rounded-control px-3 py-2.5 text-[15px] text-body no-underline outline-none data-[highlighted]:bg-tint';

const UserMenuDropdown = ({ authorities = [], onLogout }: Props) => {
  const { t } = useI18n();
  const links = [
    authorities.includes(Permission.ADMIN) && { href: ROUTES.ADMIN_PANEL, label: t('header.user.menu.admin'), Icon: ShieldCheck },
    authorities.includes(Permission.BUSINESS) && { href: ROUTES.BUSINESS_DASHBOARD, label: t('header.user.menu.dashboard'), Icon: LayoutDashboard },
    { href: ROUTES.MESSAGES, label: t('header.user.menu.messages'), Icon: Mail },
    { href: ROUTES.TRIPS, label: t('header.user.menu.trips'), Icon: Sailboat },
    { href: ROUTES.SETTINGS, label: t('header.user.menu.settings'), Icon: Settings },
  ].filter(link => !!link);

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={t('header.user.menu.open')}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-1.5 pl-3 text-ink hover:shadow-sm data-[state=open]:shadow-sm"
      >
        <Menu className="size-[18px]" aria-hidden />
        <CircleUser className="size-7" strokeWidth={1.5} aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[1300] min-w-56 rounded-panel bg-white p-1.5 font-sans shadow-raised"
        >
          {links.map(({ href, label, Icon }) => (
            <DropdownMenu.Item key={href} asChild>
              <Link href={href} className={itemClass}>
                <Icon className="size-[18px] text-muted" aria-hidden />
                {label}
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1.5 h-px bg-line" />
          <DropdownMenu.Item onSelect={onLogout} className={itemClass}>
            <LogOut className="size-[18px] text-muted" aria-hidden />
            {t('header.user.menu.logout')}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default UserMenuDropdown;
