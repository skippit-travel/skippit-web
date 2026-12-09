import Link from 'next/link';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ChevronDown, Pencil, Plus, Send, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { EmailTemplateDef } from 'utils/shapes/cms/email-shapes';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import { menuContentClass, menuItemClass } from 'components/general/menu/menu-class';
import { iconButtonClass, primaryButtonClass } from 'components/general/button/button-class';

type Props = {
  events: string[];
  templates: EmailTemplateDef[];
  onDelete: (id: number) => void;
};

const actionClass = `${iconButtonClass} text-muted hover:bg-tint hover:text-ink`;

const EmailTemplates = ({ events, templates, onDelete }: Props) => {
  const { t } = useI18n();
  const column = createColumns<EmailTemplateDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.email.templates.id') }),
    column.accessor('event', {
      header: t('admin.email.templates.event'),
      cell: ({ row }) => (
        <Link href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${row.original.id}`} className="font-semibold text-ink no-underline hover:underline">
          {row.original.event}
        </Link>
      ),
    }),
    column.accessor(row => row.translations?.en?.subject ?? '', { id: 'subject', header: t('admin.email.templates.subject') }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('CrudTable.actions')}</span>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Link href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${row.original.id}`} aria-label={t('admin.email.templates.test')} className={actionClass}>
            <Send className="size-4" aria-hidden />
          </Link>
          <Link href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${row.original.id}`} aria-label={t('CrudTable.edit')} className={actionClass}>
            <Pencil className="size-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => onDelete(row.original.id)}
            aria-label={t('CrudTable.delete')}
            className={`${iconButtonClass} text-muted hover:bg-danger-tint hover:text-danger`}
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        </div>
      ),
    }),
  ]);

  return (
    <DataTable
      rows={templates}
      columns={columns}
      toolbar={(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger disabled={!events.length} className={primaryButtonClass}>
            <Plus className="size-4" aria-hidden />
            {t('admin.email.templates.new')}
            <ChevronDown className="size-4" aria-hidden />
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content align="start" sideOffset={8} className={`${menuContentClass} max-h-80 overflow-y-auto`}>
              {events.map(event => (
                <DropdownMenu.Item key={event} asChild>
                  <Link href={{ pathname: ROUTES.CMS_EMAIL_TEMPLATES_CREATE, query: { event } }} className={menuItemClass}>{event}</Link>
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      )}
    />
  );
};

export default EmailTemplates;
