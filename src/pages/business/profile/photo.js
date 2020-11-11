import { useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { PhotoType } from 'utils/common-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormPhoto from 'components/business/profile/BusinessProfileFormPhoto';

const InitialValues = {
  photos: [],
};

const BusinessProfileListingPhotoPage = () => {
  const router = useRouter();
  const [data, setData] = useState(InitialValues);

  const onSkip = useCallback(() => {
    router.push('/business/profile/details');
  }, [router]);

  const onSubmit = useCallback(() => {
    router.push('/business/profile/details');
  }, [router]);

  const onDrop = useCallback((values, setFieldValue) => acceptedFiles => {
    const formData = new FormData();
    acceptedFiles.forEach(file => formData.append('files', file));
    formData.append('type', PhotoType.PROFILE);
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
    ajaxService.get(Backend.FETCH_BUSINESS_ACCOUNT)
      .then(res => setData({
        photos: res.data.photos?.filter(photo => photo.type === PhotoType.PROFILE) ?? [],
      }));
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        <BusinessProfileFormPhoto
          data={data}
          onSkip={onSkip}
          onSubmit={onSubmit}
          onDrop={onDrop}
          onDelete={onDelete}
          router={router}
        />
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingPhotoPage, [Permission.BUSINESS_AUTHORITY]);
