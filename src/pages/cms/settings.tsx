import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import CommissionType from 'utils/vars/admin/CommissionType';
import SkippitSettings from 'components/cms/SkippitSettings';
import { useNotification } from 'components/general/Notification';
import SkippitSettingsDef from 'utils/shapes/cms/SkippitSettingsDef';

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

const SkippitSettingsPage = () => {
  const [settings, setSettings] = useState<SkippitSettingsDef>(InitialSettings);
  const { enqueueNotification } = useNotification();

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_SKIPPIT_SETTINGS)
      .then(res => setSettings({
        ...InitialSettings,
        ...res.data,
        // Convert cents to float amount
        commission: CommissionType.FIXED === res.data.commissionType
          ? res.data.commission / 100
          : res.data.commission,
        // Convert to dates
        highSeasonDateFrom: new Date(res.data.highSeasonDateFrom),
        highSeasonDateTo: new Date(res.data.highSeasonDateTo),
      }));
  }, []);

  const onSubmit = useCallback(async (values: SkippitSettingsDef) => {
    const valuesCopy = {
      ...values,
      // Convert float to cents amount
      commission: CommissionType.FIXED === values.commissionType
        ? Number(values.commission) * 100
        : values.commission
    };
    await ajaxService.put(Backend.ADMIN_SKIPPIT_SETTINGS, valuesCopy);
    enqueueNotification('Settings saved successfully.', { variant: 'success' });
  }, [enqueueNotification]);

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
