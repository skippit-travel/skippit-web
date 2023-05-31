import { useMemo } from 'react';
import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/useUpload';
import { Formik } from 'formik';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { ProfileListingSteps } from 'components/business/profile/helpers';
import useProfileListing from 'components/business/profile/useProfileListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import BusinessProfileFormLicence from 'components/business/profile/BusinessProfileFormLicence';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormPhotos from 'components/business/profile/BusinessProfileFormPhotos';

function validate(values) {
  const errors = {};
  // if (!values.qualifications.length) errors.qualifications = 'Select at least one licence!';
  // if (!values.licencePhotos.length) errors.licencePhotos = 'Please upload a photo of your license';
  return errors;
}

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { onUpload, onDelete } = useUpload();
  const { step, errors, commons, profile, onSaveExit, onDraftSave, onSubmit } = useProfileListing(router);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  return (
    <Formik
      initialValues={profile}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, setFieldValue }) => (
          <ListingFormSC>
            <LayoutListingWizard
              title={t(`business.listing.profile.title.${step}`)}
              headerTitle={t(`business.listing.profile.aside.${step}`)}
              currentStep={step}
              steps={ProfileListingSteps}
              onSaveExit={() => onSaveExit(values)}
              onDraftSave={originStep => onDraftSave(values, originStep)}
              t={t}
            >
              {
                step === 'licence' && (
                  <BusinessProfileFormLicence
                    values={values}
                    licences={commons.licences}
                    generics={commons.generics}
                    onUpload={onUpload}
                    onDelete={onDelete}
                    setFieldValue={setFieldValue}
                    t={t}
                  />
                )
              }
              {
                step === 'basics' && (
                  <BusinessProfileFormBasics
                    values={values}
                    onDeleteCV={onDelete}
                    onUpload={onUpload}
                    setFieldValue={setFieldValue}
                    t={t}
                  />
                )
              }
              {
                step === 'details' && (
                  <BusinessProfileFormDetails
                    tags={commons.tags}
                    languages={commons.languages}
                    areaGroupsOptions={areaGroupsOptions}
                    t={t}
                  />
                )
              }
              {
                step === 'photos' && (
                  <BusinessProfileFormPhotos
                    values={values}
                    errors={errors}
                    onUpload={onUpload}
                    onDelete={onDelete}
                    setFieldValue={setFieldValue}
                    t={t}
                  />
                )
              }
            </LayoutListingWizard>
          </ListingFormSC>
        )
      }
    </Formik>
  );
};

export default withAuth(BusinessProfileListingPage);
