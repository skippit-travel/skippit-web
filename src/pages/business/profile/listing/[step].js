import { useRef, useMemo } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { useRouter } from 'next/router';
import useUploadPhotos from 'hooks/file/useUploadPhotos';
import { navItems, stepMappings } from 'components/business/profile/helpers';
import useProfileListing from 'components/business/profile/useProfileListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormPhoto from 'components/business/profile/BusinessProfileFormPhoto';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormLegal from 'components/business/profile/BusinessProfileFormLegal';
import BusinessProfileFormExtras from 'components/business/profile/BusinessProfileFormExtras';

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const formRef = useRef();
  const router = useRouter();
  const { step } = router.query;
  const { commons, profile, goToStep, onSubmit } = useProfileListing(router);
  const { onUpload, onDelete } = useUploadPhotos();

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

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
              licences: profile.licences,
              licencePhotos: profile.licencePhotos,
            }}
            licences={commons.licences}
            onDrop={onUpload}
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
              bio: profile.bio,
              phone: profile.phone,
              birthday: profile.birthday,
              cv: profile.cv,
              profilePhotos: profile.profilePhotos,
            }}
            onSubmit={onSubmit}
            goToStep={goToStep}
            t={t}
            onDrop={onUpload}
          />
        )
      }
      {
        step === 'photo' && (
          <BusinessProfileFormPhoto
            formRef={formRef}
            data={{ profilePhotos: profile.profilePhotos }}
            onSubmit={onSubmit}
            onDrop={onUpload}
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
              types: profile.types,
              languages: profile.languages,
              areaGroups: profile.areaGroups,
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
              legal: profile.legal,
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
