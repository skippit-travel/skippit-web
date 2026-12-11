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

type Tag = Api.AdminTagResponse;

const TagsPage = () => {
  const { t } = useI18n();
  const column = createColumns<Tag>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('title', { header: t('admin.field.title') }),
    column.accessor('status', { header: t('admin.field.status') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.tags')}>
      <CrudTable
        path={paths.adminTags}
        columns={columns}
        emptyRow={{ status: Status.ACTIVE }}
        fields={(
          <>
            <TextField name="title" label={t('admin.field.title')} />
            <StatusField />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(TagsPage, [Permission.ADMIN]);
