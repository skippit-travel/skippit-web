import { useState } from 'react';
import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useApiAction from 'hooks/listings/use-api-action';
import LayoutCms from 'components/layout/cms/layout-cms';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import GrantModal from 'components/cms/yachts/grant-modal';
import ReasonModal from 'components/cms/yachts/reason-modal';
import { smallButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Row = Api.AdminGrantResponse;
type Dialog = { kind: 'grant' | 'reject' | 'revoke'; grant: Row };

const NO_GRANTS: Row[] = [];
const NO_CONNECTIONS: Api.AdminConnectionResponse[] = [];

const AdminYachtGrantsPage = () => {
  const { t, formatDate } = useI18n();
  const run = useApiAction();
  const [dialog, setDialog] = useState<Dialog>();
  const { data: grants = NO_GRANTS, mutate } = useSWR<Row[]>(paths.adminYachtGrants);
  const { data: connections = NO_CONNECTIONS } = useSWR<Api.AdminConnectionResponse[]>(paths.adminConnections);

  const act = async (request: Promise<{ data: unknown }>, success: string) => {
    const result = await run(request, success);
    await mutate();
    return result.ok;
  };

  const column = createColumns<Row>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor(row => `${row.ownerName}${row.ownerEmail ? ` · ${row.ownerEmail}` : ''}`, { id: 'owner', header: t('yachts.admin.owner') }),
    column.accessor(row => `${row.provider} · ${row.account}`, { id: 'account', header: t('yachts.grants.account') }),
    column.accessor(row => row.note ?? '', { id: 'note', header: t('yachts.connections.note') }),
    column.accessor(row => `${t(`yachts.grant.${row.state}`)}${row.usable ? ` · ${t('yachts.grant.usable')}` : ''}`, { id: 'state', header: t('admin.field.status') }),
    column.accessor(row => row.vessels.length, { id: 'vessels', header: t('yachts.grants.boats') }),
    column.accessor(row => formatDate(new Date(row.requestedAt), 'd MMM yyyy'), { id: 'requestedAt', header: t('yachts.grants.requestedAt') }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('yachts.grants.actions')}</span>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          {(row.original.state === 'REQUESTED' || row.original.state === 'GRANTED') && (
            <button type="button" onClick={() => setDialog({ kind: 'grant', grant: row.original })} className={smallButtonClass}>{t('yachts.grants.grant')}</button>
          )}
          {row.original.state === 'REQUESTED' && (
            <button type="button" onClick={() => setDialog({ kind: 'reject', grant: row.original })} className={smallButtonClass}>{t('yachts.admin.reject')}</button>
          )}
          {row.original.state === 'GRANTED' && (
            <button type="button" onClick={() => setDialog({ kind: 'revoke', grant: row.original })} className={smallButtonClass}>{t('yachts.grants.revoke')}</button>
          )}
        </div>
      ),
    }),
  ]);

  const close = () => setDialog(undefined);

  return (
    <LayoutCms title={t('admin.nav.yachtGrants')}>
      <DataTable rows={grants} columns={columns} />
      {dialog?.kind === 'grant' && (
        <GrantModal grant={dialog.grant} connections={connections} onSave={dto => act(api.put(paths.adminYachtGrant(dialog.grant.id), dto), 'yachts.grants.granted')} onClose={close} />
      )}
      {dialog?.kind === 'reject' && (
        <ReasonModal title={t('yachts.grants.rejectTitle')} description={t('yachts.grants.reasonHelp')} action={t('yachts.admin.reject')} onConfirm={reason => act(api.post(paths.adminYachtGrantReject(dialog.grant.id), { reason }), 'yachts.grants.rejected')} onClose={close} />
      )}
      {dialog?.kind === 'revoke' && (
        <ReasonModal title={t('yachts.grants.revokeTitle')} description={t('yachts.grants.revokeHelp')} action={t('yachts.grants.revoke')} onConfirm={reason => act(api.post(paths.adminYachtGrantRevoke(dialog.grant.id), { reason }), 'yachts.grants.revoked')} onClose={close} />
      )}
    </LayoutCms>
  );
};

export default withAuth(AdminYachtGrantsPage, [Permission.ADMIN]);
