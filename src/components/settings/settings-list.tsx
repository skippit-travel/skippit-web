import Link from 'next/link';
import { Plus, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

type Props = {
  items: { id: number; label: string; href?: string }[];
  emptyLabel: string;
  addHref: string;
  addLabel: string;
  onDelete: (id: number) => void;
};

const SettingsList = ({ items, emptyLabel, addHref, addLabel, onDelete }: Props) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-4">
      {items.length ? (
        <ul className="m-0 flex list-none flex-col divide-y divide-line rounded-panel border border-line p-0">
          {items.map(item => (
            <li key={item.id} className="flex items-center gap-4 py-2 pr-2 pl-5">
              {item.href ? (
                <Link href={item.href} className="min-w-0 flex-1 truncate py-2 font-semibold text-ink no-underline hover:underline">{item.label}</Link>
              ) : (
                <span className="min-w-0 flex-1 truncate py-2 font-semibold text-ink">{item.label}</span>
              )}
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                aria-label={t('settings.delete', { name: item.label })}
                className="flex size-10 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-muted hover:bg-danger-tint hover:text-danger"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 rounded-panel bg-tint px-5 py-8 text-center text-[15px] text-muted">{emptyLabel}</p>
      )}
      <Link
        href={addHref}
        className="inline-flex h-11 items-center gap-2 self-start rounded-control border border-line px-4 text-[15px] font-semibold text-ink no-underline hover:border-ink"
      >
        <Plus className="size-4" aria-hidden />
        {addLabel}
      </Link>
    </div>
  );
};

export default SettingsList;
