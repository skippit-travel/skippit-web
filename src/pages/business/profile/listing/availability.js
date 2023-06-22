import { useRef, useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import { useNotification } from 'components/general/Notification';
import { revertAvailability, transformAvailability } from 'utils/transform/transform-availability';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileFormAvailability from 'components/business/profile/BusinessProfileFormAvailability';

const InitialValuesDefaults = {
  // TODO: requireApproval: Hardcode it for the time being.
  // Discuss at a later point if we want to give the option of books without requiring approval
  requireApproval: true,
  minDays: '',
  maxDays: '',
  availabilityPeriods: [
    { amount: '', dates: [] },
  ],
};

const BusinessProfileListingAvailabilitiesPage = () => {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const isMounted = useRef(true);
  const [availability, setAvailability] = useState(InitialValuesDefaults);

  async function fetchData() {
    const res = await ajaxService.get(Backend.AVAILABILITIES);
    if (isMounted.current) {
      setAvailability(transformAvailability(res.data) ?? InitialValuesDefaults);
    }
  }

  const onSubmit = useCallback(async values => {
    await ajaxService.post(Backend.AVAILABILITIES, revertAvailability(values));
    fetchData();
    enqueueNotification("Availability saved successfully!", { variant: 'success' })
  }, [enqueueNotification]);

  useEffect(() => {
    fetchData();
    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileFormAvailability
        data={availability}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingAvailabilitiesPage, [Permission.BUSINESS]);
