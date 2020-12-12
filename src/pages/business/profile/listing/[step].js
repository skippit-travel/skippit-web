import { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { PhotoType } from 'utils/common-utils';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import transformProfileListing from 'utils/transform/transform-profile-listing';
import { navItems, stepMappings, getStepData } from 'components/business/profile/helpers';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormPhoto from 'components/business/profile/BusinessProfileFormPhoto';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormLegal from 'components/business/profile/BusinessProfileFormLegal';
import BusinessProfileFormExtras from 'components/business/profile/BusinessProfileFormExtras';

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
  cv: [],
  profilePhotos: [],
  // Details
  types: [],
  languages: [],
  areaGroups: [],
  // Licence
  licences: [],
  licencePhotos: [],
  legal: {
    companyName: '',
    activity: '',
    taxpayerId: '',
    taxAuthority: '',
    address: '',
    // phone: '',
    iban: '',
  },
};

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const formRef = useRef();
  const router = useRouter();
  const { step } = router.query;
  const [commons, setCommons] = useState(InitialCommons);
  const [data, setData] = useState(InitialValues);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  const goToStep = useCallback(toStep => () => {
    router.push(`/business/profile/listing/${toStep}`);
  }, [router]);

  const onDrop = useCallback((type, currentPhotos, setFieldValue) => acceptedFiles => {
    const field = PhotoType.LICENCE ? 'licencePhotos' : 'profilePhotos';
    const formData = new FormData();
    formData.append('type', type);
    acceptedFiles.forEach(file => formData.append('files', file));
    ajaxService.post(Backend.UPLOAD_PHOTOS, formData)
      .then(res => setFieldValue(field, [...currentPhotos, ...res.data]));
  }, []);

  const onDelete = useCallback((values, id, setFieldValue) => {
    ajaxService.delete(Backend.UPLOAD_PHOTOS, id)
      .then(() => {
        const photos = values.photos.filter(photo => photo.id !== id);
        setFieldValue('photos', photos);
      });
  }, []);

  const onSubmit = useCallback(values => {
    const valuesFormatted = {
      ...values,
      languages: values.languages?.map(id => ({ id })),
      areaGroups: values.areaGroups?.map(id => ({ id })),
      licences: values.licences?.map(id => ({ id })),
    };
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE, valuesFormatted)
      .then(() => {
        setData(state => ({ ...state, ...values }));
        goToStep(stepMappings[step].next)();
      });
  }, [step, goToStep]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE)
      .then(res => setData(transformProfileListing(res.data)));
  }, []);

  return (
    <LayoutListingWizard
      formRef={formRef}
      title={t(`business.listing.profile.title.${step}`)}
      headerTitle={t(`business.listing.profile.aside.${step}`)}
      navItems={navItems}
      showNext={!!goToStep(stepMappings[step].next)}
      onSkip={goToStep(stepMappings[step].next)}
      onBack={stepMappings[step].back && goToStep(stepMappings[step].back)}
    >
      {
        step === 'licence' && (
          <BusinessProfileFormLicence
            formRef={formRef}
            data={{
              licences: data.licences,
              licencePhotos: data.licencePhotos,
            }}
            licences={commons.licences}
            onDrop={onDrop}
            onDelete={onDelete}
            onBack={goToStep('details')}
            onSkip={goToStep('availability')}
            onSubmit={onSubmit}
            goToStep={goToStep}
            t={t}
          />
        )
      }
      {
        step === 'basics' && (
          <BusinessProfileFormBasics
            formRef={formRef}
            data={{
              bio: data.bio,
              phone: data.phone,
              birthday: data.birthday,
              cv: data.cv,
              profilePhotos: data.profilePhotos,
            }}
            onSubmit={onSubmit}
            goToStep={goToStep}
            t={t}
            onDrop={onDrop}
          />
        )
      }
      {
        step === 'photo' && (
          <BusinessProfileFormPhoto
            formRef={formRef}
            data={{ profilePhotos: data.profilePhotos }}
            onSubmit={onSubmit}
            onDrop={onDrop}
            onDelete={onDelete}
            goToStep={goToStep}
            t={t}
          />
        )
      }
      {
        step === 'details' && (
          <BusinessProfileFormDetails
            formRef={formRef}
            data={{
              types: data.types,
              languages: data.languages,
              areaGroups: data.areaGroups,
            }}
            languages={commons.languages}
            areaGroupsOptions={areaGroupsOptions}
            onSubmit={onSubmit}
            goToStep={goToStep}
            t={t}
          />
        )
      }
      {
        step === 'legal' && (
          <BusinessProfileFormLegal
            formRef={formRef}
            data={{
              legal: data.legal,
              // companyName: data.legal.companyName,
              // activity: data.legal.activity,
              // taxpayerId: data.legal.taxpayerId,
              // taxAuthority: data.legal.taxAuthority,
              // address: data.legal.address,
              // // phone: data.legal.phone,
              // iban: data.legal.iban,
            }}
            onSubmit={onSubmit}
            t={t}
          />
        )
      }
      {
        step === 'extras' && (
          <BusinessProfileFormExtras />
        )
      }
    </LayoutListingWizard>
  );
};

export default withAuth(BusinessProfileListingPage, [Permission.BUSINESS_AUTHORITY]);
