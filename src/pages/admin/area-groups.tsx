import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import LayoutCms from 'components/layout/cms/layout-cms';
import CrudTable from 'components/cms/table/crud-table';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import { createColumns } from 'components/cms/table/data-table';
import type * as Api from 'utils/shapes/api-types';

type AreaGroup = Api.AdminAreaGroupResponse;

const AreaGroupsPage = () => {
  const { t } = useI18n();
  const column = createColumns<AreaGroup>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('code', { header: t('admin.field.code') }),
    column.accessor('status', { header: t('admin.field.status') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.areaGroups')}>
      <CrudTable
        path={paths.adminAreaGroups}
        columns={columns}
        emptyRow={{ status: Status.ACTIVE }}
        fields={(
          <>
            <TextField name="code" label={t('admin.field.code')} />
            <StatusField />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AreaGroupsPage, [Permission.ADMIN]);
