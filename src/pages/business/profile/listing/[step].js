import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import { Formik } from 'formik';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/useUpload';
import useUserPhoto from 'hooks/media/useUserPhoto';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { ProfileListingSteps } from 'components/business/profile/helpers';
import useProfileListing from 'components/business/profile/useProfileListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import CrewListingProfile from 'components/business/profile/CrewListingProfile';
import CrewListingLicence from 'components/business/profile/CrewListingLicence';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormPhotos from 'components/business/profile/BusinessProfileFormPhotos';
import CrewListingPersonalDetails from 'components/business/profile/CrewListingPersonalDetails';

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { onUpload, onDelete } = useUpload();
  const { userPhoto, onUploadUserPhoto, onDeleteUserPhoto } = useUserPhoto();
  const { step, errors, commons, profile, onAddQualification, onSaveExit, onDraftSave, onSubmit } = useProfileListing(router);
  return (
    <Formik
      initialValues={profile}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, touched, setFieldValue }) => (
          <ListingFormSC>
            <LayoutListingWizard
              title={t(`listing.crew.title.${step}`)}
              headerTitle={t(`listing.crew.aside.${step}`)}
              currentStep={step}
              steps={ProfileListingSteps}
              onSaveExit={() => onSaveExit(values)}
              onDraftSave={originStep => onDraftSave(values, originStep)}
              t={t}
            >
              {
                step === 'personal' && (
                  <CrewListingPersonalDetails
                    values={values}
                    touched={touched}
                    languagesOptions={commons.languages}
                    setFieldValue={setFieldValue}
                  />
                )
              }
              {
                step === 'profile' && (
                  <CrewListingProfile
                    values={values}
                    userPhoto={userPhoto}
                    areaGroupsOptions={commons.areaGroups}
                    tagsOptions={commons.tags}
                    onUploadUserPhoto={onUploadUserPhoto}
                    onDeleteUserPhoto={onDeleteUserPhoto}
                    onUpload={onUpload}
                    onDelete={onDelete}
                    setFieldValue={setFieldValue}
                  />
                )
              }
              {
                step === 'licence' && (
                  <CrewListingLicence
                    values={values}
                    licences={commons.licences}
                    generics={commons.generics}
                    onAddQualification={onAddQualification(setFieldValue)}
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
                    tagsOptions={commons.tags}
                    languagesOptions={commons.languages}
                    areaGroupsOptions={commons.areaGroups}
                    onChange={setFieldValue}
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
