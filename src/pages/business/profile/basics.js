import { useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';

const InitialValues = {
  firstName: '',
  lastName: '',
  bio: '',
  phone: '',
  birthday: null,
};

const BusinessProfileListingBasicsPage = () => {
  const router = useRouter();
  const [data, setData] = useState(InitialValues);

  const onSkip = useCallback(() => {
    router.push('/business/profile/photo');
  }, [router]);

  const onSubmit = useCallback(values => {
    ajaxService.put(Backend.BUSINESS_ACCOUNT_BASICS, values)
      .then(() => router.push('/business/profile/photo'));
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.FETCH_BUSINESS_ACCOUNT)
      .then(res => setData({
        firstName: res.data.firstName ?? '',
        lastName: res.data.lastName ?? '',
        bio: res.data.bio ?? '',
        phone: res.data.phone ?? '',
        birthday: res.data.birthday ?? null,
      }));
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        <BusinessProfileFormBasics
          data={data}
          onSubmit={onSubmit}
          onSkip={onSkip}
        />
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingBasicsPage, [Permission.BUSINESS_AUTHORITY]);
