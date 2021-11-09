import { useRef, useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, ajaxService } from 'actions';
import { revertAvailabilityConfig, transformAvailabilityConfig } from 'utils/transform/transform-availability';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileFormAvailability from 'components/business/profile/BusinessProfileFormAvailability';

const InitialValuesDefaults = {
  // TODO: requireApproval: Hardcode it for the time being.
  // Discuss at a later point if we want to give the option of books without requiring approval
  requireApproval: true,
  minDays: '',
  maxDays: '',
  availabilities: [
    { eurocents: '', items: [] },
  ],
};

const BusinessProfileListingAvailabilitiesPage = () => {
  const { t } = useI18n();
  const isMounted = useRef(true);
  const [config, setConfig] = useState(InitialValuesDefaults);

  async function fetchData() {
    const res = await ajaxService.get(Backend.AVAILABILITIES);
    if (isMounted.current) {
      setConfig(state => ({
        ...cloneDeep(state),
        ...transformAvailabilityConfig(res.data),
      }));
    }
  }

  const onSubmit = useCallback(async values => {
    await ajaxService.post(Backend.AVAILABILITIES, revertAvailabilityConfig(values));
    fetchData();
  }, []);

  useEffect(() => {
    fetchData();
    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileFormAvailability
        data={config}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingAvailabilitiesPage, [Permission.BUSINESS]);
