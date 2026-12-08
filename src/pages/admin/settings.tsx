import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import CommissionType from 'utils/vars/admin/commission-type';
import SkippitSettings from 'components/cms/skippit-settings';
import { useNotification } from 'components/general/notification';
import SkippitSettingsDef from 'utils/shapes/cms/skippit-settings-def';

const InitialSettings: SkippitSettingsDef = {
  vat: '',
  commission: '',
  commissionType: CommissionType.FIXED,
  skipPayment: false,
  highSeasonDateFrom: null,
  highSeasonDateTo: null,
  lowSeasonFullRefundDays: '',
  lowSeasonPartialRefundDays: '',
  highSeasonFullRefundDays: '',
  highSeasonPartialRefundDays: ''
};

type SkippitSettingsResponse = Omit<SkippitSettingsDef, 'highSeasonDateFrom' | 'highSeasonDateTo'> & {
  highSeasonDateFrom?: string | null;
  highSeasonDateTo?: string | null;
};

const SkippitSettingsPage = () => {
  const { enqueueNotification } = useNotification();
  const { data, mutate } = useSWR<SkippitSettingsResponse>(paths.adminSettings);
  const settings: SkippitSettingsDef = data
    ? {
        ...InitialSettings,
        ...data,
        commission: CommissionType.FIXED === data.commissionType ? Number(data.commission) / 100 : data.commission,
        highSeasonDateFrom: data.highSeasonDateFrom ? new Date(data.highSeasonDateFrom) : null,
        highSeasonDateTo: data.highSeasonDateTo ? new Date(data.highSeasonDateTo) : null,
      }
    : InitialSettings;

  const onSubmit = async (values: SkippitSettingsDef) => {
    const valuesCopy = {
      ...values,
      // Convert float to cents amount
      commission: CommissionType.FIXED === values.commissionType
        ? Number(values.commission) * 100
        : values.commission
    };
    await api.put(paths.adminSettings, valuesCopy);
    await mutate();
    enqueueNotification('Settings saved successfully.', { variant: 'success' });
  };

  return (
    <LayoutCms>
      <SkippitSettings
        settings={settings}
        onSubmit={onSubmit}
      />
    </LayoutCms>
  );
};

export default withAuth(SkippitSettingsPage, [Permission.ADMIN]);
