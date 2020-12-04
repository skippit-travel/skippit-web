import { useState, useEffect, useCallback, useRef } from 'react';
import { Permission, withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, ajaxService } from 'actions';
import { useRouter } from 'next/router';
import { navItems, stepMappings } from 'components/business/profile/helpers';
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
  const { t } = useI18n();
  const formRef = useRef();
  const router = useRouter();
  const [availabilities, setAvailabilities] = useState(InitialValuesDefaults);

  const onBack = useCallback(() => {
    router.push(`/business/profile/listing/${stepMappings.availability.back}`);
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
      formRef={formRef}
      title="business.listing.profile.title.availabilities"
      navItems={navItems}
      onBack={onBack}
      data={availabilities}
      onSubmit={onSubmit}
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

export default withAuth(BusinessProfileListingAvailabilitiesPage, [Permission.BUSINESS_AUTHORITY]);;
