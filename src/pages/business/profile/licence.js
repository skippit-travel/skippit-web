import { useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import { useRouter } from 'next/router';
import { PhotoType } from 'utils/common-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';

const InitialValues = {
  licences: '',
  photos: [],
};

const BusinessProfileListingLicencePage = () => {
  const router = useRouter();
  const [commons, setCommons] = useState({ licences: [] });
  const [data, setData] = useState(InitialValues);

  const onBack = useCallback(() => router.push('/business/profile/details'), [router]);
  const onSkip = useCallback(() => router.push('/business/profile/availability'), [router]);
  const onSubmit = useCallback(values => {
    const valuesNew = {
      ...values,
      licences: [...values.licences],
    };
    valuesNew.licences = valuesNew.licences.map(l => ({ id: l }));
    ajaxService.put(Backend.BUSINESS_ACCOUNT_LICENCE, valuesNew)
      .then(() => router.push('/business/profile/availability'));
  }, [router]);

  const onDrop = useCallback((values, setFieldValue) => acceptedFiles => {
    const formData = new FormData();
    acceptedFiles.forEach(file => formData.append('files', file));
    formData.append('type', PhotoType.LICENCE);
    ajaxService.post(Backend.BUSINESS_ACCOUNT_PHOTOS, formData)
      .then(res => setFieldValue('photos', [...values.photos, ...res.data]));
  }, []);

  const onDelete = useCallback((values, id, setFieldValue) => {
    ajaxService.delete(Backend.BUSINESS_ACCOUNT_PHOTOS, id)
      .then(() => {
        const photos = values.photos.filter(photo => photo.id !== id);
        setFieldValue('photos', photos);
      });
  }, []);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.FETCH_BUSINESS_ACCOUNT)
      .then(res => setData({
        licences: res.data.licences?.map(l => l.id) ?? '',
        photos: res.data.photos?.filter(photo => photo.type === PhotoType.LICENCE) ?? [],
      }));
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        <BusinessProfileFormLicence
          data={data}
          licences={commons.licences}
          onDrop={onDrop}
          onDelete={onDelete}
          onBack={onBack}
          onSkip={onSkip}
          onSubmit={onSubmit}
        />
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingLicencePage, [Permission.BUSINESS_AUTHORITY]);
