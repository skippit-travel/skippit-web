import { useState, useEffect, useCallback, useRef } from 'react';
import { Permission, withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, ajaxService } from 'actions';
import { useRouter } from 'next/router';
import { revertAvailabilityConfig, transformAvailabilityConfig } from 'utils/transform/transform-availability';
import { ProfileListingSteps } from 'components/business/profile/helpers';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileFormAvailability from 'components/business/profile/BusinessProfileFormAvailability';

const InitialValuesDefaults = {
  minDays: '',
  maxDays: '',
  availabilities: [
    { eurocents: '', items: [] },
  ],
};

const BusinessProfileListingAvailabilitiesPage = () => {
  const isMounted = useRef(true);
  const { t } = useI18n();
  const formRef = useRef();
  const router = useRouter();
  const [availabilities, setAvailabilities] = useState(InitialValuesDefaults);

  const goToStep = useCallback(toStep => {
    router.push(`/business/profile/listing/${toStep}`);
  }, [router]);

  const fetchData = useCallback(async () => {
    const res = await ajaxService.get(Backend.AVAILABILITIES);
    if (isMounted.current) {
      setAvailabilities(state => ({
        ...cloneDeep(state),
        ...transformAvailabilityConfig(res.data),
      }));
    }
  }, []);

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
    <LayoutListingWizard
      formRef={formRef}
      title={t('business.listing.profile.title.availability')}
      headerTitle={t('business.listing.profile.aside.availability')}
      currentStep="availability"
      steps={ProfileListingSteps}
      goToStep={goToStep}
    >
      <BusinessProfileFormAvailability
        formRef={formRef}
        data={availabilities}
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutListingWizard>
  );
};

export default withAuth(BusinessProfileListingAvailabilitiesPage, [Permission.BUSINESS_AUTHORITY]);
