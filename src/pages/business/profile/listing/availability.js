import { useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, ajaxService } from 'actions';
import { useRouter } from 'next/router';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileListingWizardAside from 'components/business/profile/BusinessProfileListingWizardAside';
import BusinessProfileFormAvailability from 'components/business/profile/BusinessProfileFormAvailability';

const InitialValuesDefaults = {
  minDays: '',
  maxDays: '',
  availabilities: [
    { eurocents: '', items: [] },
  ],
};

const BusinessProfileListingAvailabilitiesPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [availabilities, setAvailabilities] = useState(InitialValuesDefaults);

  const onBack = useCallback(() => {
    router.push('/business/profile/listing/licence');
  }, [router]);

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
    <LayoutListingWizard
      title="business.listing.profile.title.availabilities"
      aside={BusinessProfileListingWizardAside}
      onBack={onBack}
    >
      <BusinessProfileFormAvailability
        availabilities={availabilities}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutListingWizard>
  );
};

export default BusinessProfileListingAvailabilitiesPage;
