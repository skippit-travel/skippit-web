import { useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormAvailabilities from 'components/business/profile/BusinessProfileFormAvailabilities';

const InitialValuesDefaults = {
  minDays: '',
  maxDays: '',
  availabilities: [
    { eurocents: '', items: [] },
  ],
};

const BusinessProfileListingAvailabilitiesPage = () => {
  const { t } = useI18n();
  const [availabilities, setAvailabilities] = useState(InitialValuesDefaults);

  const fetchData = useCallback(async () => {
    const res = await ajaxService.get(Backend.AVAILABILITIES);
    setAvailabilities(state => ({
      ...cloneDeep(state),
      ...res.data,
    }));
  }, []);

  const onSubmit = useCallback(async values => {
    await ajaxService.post(Backend.AVAILABILITIES, values);
    fetchData();
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        <BusinessProfileFormAvailabilities
          availabilities={availabilities}
          onSubmit={onSubmit}
          t={t}
        />
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default BusinessProfileListingAvailabilitiesPage;
