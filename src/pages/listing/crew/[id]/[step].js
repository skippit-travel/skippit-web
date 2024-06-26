import { withAuth } from 'auth';
import { Formik } from 'formik';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { useParams } from 'next/navigation';
import useUpload from 'hooks/file/useUpload';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import useListing from 'components/layout/listing/useListing';
import useUploadCompanyLogo from 'hooks/file/useUploadCompanyLogo';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import useCrewListing from 'components/business/profile/useCrewListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import CrewListingProfile from 'components/business/profile/CrewListingProfile';
import CrewListingLicence from 'components/business/profile/CrewListingLicence';
import { getValidate, getSkipperListingSteps } from 'utils/helpers/listing/crew-helpers';
import CrewListingCompanyDetails from 'components/business/profile/CrewListingCompanyDetails';
import CrewListingPersonalDetails from 'components/business/profile/CrewListingPersonalDetails';

function initializeTouched(errors = {}) {
  const touched = {};
  Object.keys(errors)
    .forEach(key => touched[key] = true);
  return touched;
}

const BusinessProfileListingPage = () => {
  const { t } = useI18n();
  const { id } = useParams();
  const { onUpload, onDelete } = useUpload();
  const {
    errors,
    commons,
    companies,
    crew,
    onUploadUserPhoto,
    onDeleteUserPhoto,
    onAddQualification,
    draftSave,
    submit,
    identityCard
  } = useCrewListing(id);
  const { onUpload: onUploadCompanyLogo, onDelete: onDeleteCompanyLogo } = useUploadCompanyLogo(crew.company?.id, crew.id);
  const { steps, currentStep, onDraftSave, onSubmit } = useListing({
    steps: getSkipperListingSteps(id),
    draftSave,
    submit,
  });
  return (
    <Formik
      initialValues={crew}
      onSubmit={onSubmit}
      validate={getValidate(currentStep)}
      initialErrors={errors?.[currentStep]}
      initialTouched={initializeTouched(errors?.[currentStep])}
      enableReinitialize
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
              onSaveExit={() => onDraftSave(values, { redirectPath: ROUTES.BUSINESS_LISTINGS })}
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
                    skipperId={values.id}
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
                currentStep === CrewStep.STEP_4 && (
                  <CrewListingCompanyDetails
                    companies={companies}
                    countries={commons.countries}
                    onUploadLogo={onUploadCompanyLogo(values.company?.id, values.id, setFieldValue)}
                    onDeleteLogo={onDeleteCompanyLogo(values.company?.id, setFieldValue)}
                    identityCard={identityCard}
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
