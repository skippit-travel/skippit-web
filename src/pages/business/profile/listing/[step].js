import { useRef, useMemo } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/useUpload';
import { ProfileListingSteps } from 'components/business/profile/helpers';
import useProfileListing from 'components/business/profile/useProfileListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormPhotos from 'components/business/profile/BusinessProfileFormPhotos';

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const formRef = useRef();
  const router = useRouter();
  const { onUpload, onDelete } = useUpload();
  const { step, commons, profile, goToStep, onSubmit } = useProfileListing(router);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  return (
    <LayoutListingWizard
      formRef={formRef}
      title={t(`business.listing.profile.title.${step}`)}
      headerTitle={t(`business.listing.profile.aside.${step}`)}
      currentStep={step}
      steps={ProfileListingSteps}
      goToStep={goToStep}
    >
      {
        step === 'licence' && (
          <BusinessProfileFormLicence
            formRef={formRef}
            data={{
              licenceTypes: profile.licenceTypes,
              qualifications: profile.qualifications,
              licences: profile.licences,
              licencePhotos: profile.licencePhotos,
            }}
            licences={commons.licences}
            onUpload={onUpload}
            onDelete={onDelete}
            onSubmit={onSubmit}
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
            onDeleteCV={onDelete}
            onUpload={onUpload}
            onSubmit={onSubmit}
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
              firstAid: profile.firstAid,
              tags: profile.tags,
            }}
            languages={commons.languages}
            areaGroupsOptions={areaGroupsOptions}
            tags={commons.tags}
            onSubmit={onSubmit}
            t={t}
          />
        )
      }
      {
        step === 'photos' && (
          <BusinessProfileFormPhotos
            formRef={formRef}
            data={{
              galleryPhotos: profile.galleryPhotos,
            }}
            onUpload={onUpload}
            onDelete={onDelete}
            onSubmit={onSubmit}
            t={t}
          />
        )
      }
    </LayoutListingWizard>
  );
};

export default withAuth(BusinessProfileListingPage, [Permission.BUSINESS]);
