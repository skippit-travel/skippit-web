import {useState, useEffect, useCallback} from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import CommissionType from 'utils/vars/admin/CommissionType';
import LayoutCms from 'components/layout/cms/LayoutCms';
import SkippitSettings from 'components/cms/SkippitSettings';
import { useNotification } from 'components/general/Notification';

const InitialSettings = {
  vat: '',
  commission: '',
  commissionType: CommissionType.FIXED,
  skipPayment: false,
};

const SkippitSettingsPage = () => {
  const [settings, setSettings] = useState(InitialSettings);
  const { enqueueNotification } = useNotification();

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_SKIPPIT_SETTINGS)
      .then(res => setSettings({
        ...res.data,
        // Convert cents to float amount
        commission: CommissionType.FIXED === res.data.commissionType
          ? res.data.commission / 100
          : res.data.commission,
      }));
  }, []);

  const onSubmit = useCallback(async values => {
    const valuesCopy = {
      ...values,
      // Convert float to cents amount
      commission: CommissionType.FIXED === values.commissionType
        ? values.commission * 100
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
