import useI18n from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';
import SelectField from 'components/general/fields/select-field';

type Props = { statuses?: Status[] };

const StatusField = ({ statuses = [Status.ACTIVE, Status.DISABLED] }: Props) => {
  const { t } = useI18n();
  return (
    <SelectField
      name="status"
      label={t('admin.field.status')}
      options={statuses.map(status => ({ value: status, label: status }))}
    />
  );
};

export default StatusField;
