import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import LayoutCms from 'components/layout/cms/layout-cms';
import CrudTable from 'components/cms/table/crud-table';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import { createColumns } from 'components/cms/table/data-table';
import { QualificationTypeOptions } from 'utils/vars/commons/qualification-type';
import type * as Api from 'utils/shapes/api-types';

type Qualification = Api.AdminQualificationResponse;

const AdminQualificationsPage = () => {
  const { t } = useI18n();
  const column = createColumns<Qualification>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('title', { header: t('admin.field.title') }),
    column.accessor('country', { header: t('admin.field.country') }),
    column.accessor('type', { header: t('admin.field.type') }),
    column.accessor('status', { header: t('admin.field.status') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.qualifications')}>
      <CrudTable
        path={paths.adminQualifications}
        columns={columns}
        emptyRow={{ title: '', country: '', status: Status.ACTIVE }}
        fields={(
          <>
            <TextField name="title" label={t('admin.field.title')} />
            <TextField name="country" label={t('admin.field.country')} />
            <SelectField name="type" label={t('admin.field.type')} options={QualificationTypeOptions} />
            <StatusField />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminQualificationsPage, [Permission.ADMIN]);
