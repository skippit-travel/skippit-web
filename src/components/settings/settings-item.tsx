import Link from 'next/link';
import { ChevronRight, type LucideIcon } from 'lucide-react';

type Props = {
  href: string;
  icon: LucideIcon;
  title: string;
  description?: string;
};

const SettingsItem = ({ href, icon: Icon, title, description }: Props) => (
  <Link href={href} className="flex items-center gap-4 rounded-panel border border-line p-5 text-body no-underline transition-colors hover:border-ink">
    <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-tint text-primary">
      <Icon className="size-5" aria-hidden />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block font-semibold text-ink">{title}</span>
      {description && <span className="block text-sm text-muted">{description}</span>}
    </span>
    <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden />
  </Link>
);

export default SettingsItem;
