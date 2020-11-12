import { useMemo, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { PhotoType } from 'utils/common-utils';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import transformProfileListing from 'utils/transform/transform-profile-listing';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormPhoto from 'components/business/profile/BusinessProfileFormPhoto';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';

const InitialCommons = {
  languages: [],
  areaGroups: [],
  licences: [],
};

const InitialValues = {
  // Basics
  firstName: '',
  lastName: '',
  bio: '',
  phone: '',
  birthday: null,
  // Photo
  profilePhotos: [],
  // Details
  types: '',
  languages: '',
  areaGroups: '',
  // Licence
  licences: '',
  licencePhotos: [],
};

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { step } = router.query;
  const [commons, setCommons] = useState(InitialCommons);
  const [data, setData] = useState(InitialValues);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  const goToStep = useCallback(toStep => () => {
    router.push('/business/profile/listing/[step]', `/business/profile/listing/${toStep}`);
  }, [router]);

  const onDrop = useCallback((type, currentPhotos, setFieldValue) => acceptedFiles => {
    const field = PhotoType.LICENCE ? 'licencePhotos' : 'profilePhotos';
    const formData = new FormData();
    formData.append('type', type);
    acceptedFiles.forEach(file => formData.append('files', file));
    ajaxService.post(Backend.BUSINESS_ACCOUNT_PHOTOS, formData)
      .then(res => setFieldValue(field, [...currentPhotos, ...res.data]));
  }, []);

  const onDelete = useCallback((values, id, setFieldValue) => {
    ajaxService.delete(Backend.BUSINESS_ACCOUNT_PHOTOS, id)
      .then(() => {
        const photos = values.photos.filter(photo => photo.id !== id);
        setFieldValue('photos', photos);
      });
  }, []);

  const onSubmit = useCallback(values => {
    ajaxService.put(Backend.BUSINESS_ACCOUNT_BASICS, values)
      .then(() => router.push('/business/profile/photo'));
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.FETCH_BUSINESS_ACCOUNT)
      .then(res => setData(transformProfileListing(res.data)));
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        {
          step === 'basics' && (
            <BusinessProfileFormBasics
              data={data}
              onSubmit={onSubmit}
              onSkip={goToStep('photo')}
              t={t}
            />
          )
        }
        {
          step === 'photo' && (
            <BusinessProfileFormPhoto
              data={data}
              onBack={goToStep('basics')}
              onSkip={goToStep('details')}
              onSubmit={onSubmit}
              onDrop={onDrop}
              onDelete={onDelete}
              router={router}
              t={t}
            />
          )
        }
        {
          step === 'details' && (
            <BusinessProfileFormDetails
              data={data}
              languages={commons.languages}
              areaGroupsOptions={areaGroupsOptions}
              onBack={goToStep('photo')}
              onSkip={goToStep('licence')}
              onSubmit={onSubmit}
              t={t}
            />
          )
        }
        {
          step === 'licence' && (
            <BusinessProfileFormLicence
              data={data}
              licences={commons.licences}
              onDrop={onDrop}
              onDelete={onDelete}
              onBack={goToStep('details')}
              onSkip={goToStep('availability')}
              onSubmit={onSubmit}
              t={t}
            />
          )
        }
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingPage, [Permission.BUSINESS_AUTHORITY]);
