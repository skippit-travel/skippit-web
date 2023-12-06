import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import { Formik } from 'formik';
import useUpload from 'hooks/file/useUpload';
import ROUTES from 'utils/vars/routes';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import useListing from 'components/layout/listing/useListing';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import useCrewListing from 'components/business/profile/useCrewListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import CrewListingProfile from 'components/business/profile/CrewListingProfile';
import CrewListingLicence from 'components/business/profile/CrewListingLicence';
import { ProfileListingSteps, getValidate } from 'components/business/profile/helpers';
import BusinessProfileFormBasics from 'components/business/profile/BusinessProfileFormBasics';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';
import BusinessProfileFormPhotos from 'components/business/profile/BusinessProfileFormPhotos';
import CrewListingPersonalDetails from 'components/business/profile/CrewListingPersonalDetails';

function initializeTouched(errors = {}) {
  const touched = {};
  Object.keys(errors)
    .forEach(key => touched[key] = true);
  return touched;
}

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const { onUpload, onDelete } = useUpload();
  const { errors, commons, crew, onUploadUserPhoto, onDeleteUserPhoto, onAddQualification, draftSave, submit } = useCrewListing();
  const { steps, currentStep, onDraftSave } = useListing({
    steps: ProfileListingSteps,
    draftSave,
  });
  return (
    <Formik
      initialValues={crew}
      onSubmit={submit}
      validate={getValidate(currentStep)}
      enableReinitialize
      initialErrors={errors?.[currentStep]}
      initialTouched={initializeTouched(errors?.[currentStep])}
    >
      {
        ({ values, touched, setFieldValue }) => (
          <ListingFormSC>
            <LayoutListingWizard
              tabTitle={t(`listing.crew.title.${currentStep}`)}
              headerTitle={t(steps[currentStep]?.label)}
              errors={errors}
              steps={steps}
              currentStep={currentStep}
              lastVisitedStep={values.step}
              onSaveExit={() => onDraftSave(values, { redirectPath: ROUTES.LISTINGS })}
              onDraftSave={options => onDraftSave(values, options)}
            >
              {
                currentStep === CrewStep.STEP_1 && (
                  <CrewListingPersonalDetails
                    languagesOptions={commons.languages}
                  />
                )
              }
              {
                currentStep === CrewStep.STEP_2 && (
                  <CrewListingProfile
                    areaGroupsOptions={commons.areaGroups}
                    tagsOptions={commons.tags}
                    onUploadUserPhoto={onUploadUserPhoto(setFieldValue)}
                    onDeleteUserPhoto={onDeleteUserPhoto(setFieldValue)}
                    onUpload={onUpload}
                    onDelete={onDelete}
                  />
                )
              }
              {
                currentStep === CrewStep.STEP_3 && (
                  <CrewListingLicence
                    licences={commons.licences}
                    generics={commons.generics}
                    onAddQualification={onAddQualification(setFieldValue)}
                  />
                )
              }
              {
                currentStep === 'basics' && (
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
                currentStep === 'details' && (
                  <BusinessProfileFormDetails
                    tagsOptions={commons.tags}
                    languagesOptions={commons.languages}
                    areaGroupsOptions={commons.areaGroups}
                    onChange={setFieldValue}
                  />
                )
              }
              {
                currentStep === 'photos' && (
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
