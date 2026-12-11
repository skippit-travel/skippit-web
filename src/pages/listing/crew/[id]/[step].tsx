import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import { Form, Formik } from 'formik';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/use-upload';
import CrewStep from 'utils/vars/product/crew/crew-step';
import { initializeTouched } from 'utils/listing-helpers';
import useListing from 'hooks/listings/use-listing';
import useUploadCompanyLogo from 'hooks/file/use-upload-company-logo';
import useCrewListing from 'hooks/listings/use-crew-listing';
import LayoutListingWizard from 'components/layout/listing/layout-listing-wizard';
import CrewListingProfile from 'components/business/profile/crew-listing-profile';
import CrewListingLicence from 'components/business/profile/crew-listing-licence';
import { getValidate, getSkipperListingSteps } from 'utils/helpers/listing/crew-helpers';
import CrewListingCompanyDetails from 'components/business/profile/crew-listing-company-details';
import CrewListingPersonalDetails from 'components/business/profile/crew-listing-personal-details';
import ListingRejectionNotice from 'components/business/listing/listing-rejection-notice';
import Status from 'utils/vars/commons/status';

const SkipperListingPage = () => {
  const { t } = useI18n();
  const { id } = useRouter().query;
  const skipperId = Number(id);
  const { onUpload, onDelete } = useUpload();
  const {
    errors,
    commons,
    companies,
    crew,
    listingValues,
    onUploadUserPhoto,
    onDeleteUserPhoto,
    onAddQualification,
    draftSave,
    submit,
    identityCard
  } = useCrewListing(skipperId);
  const { onUpload: onUploadCompanyLogo, onDelete: onDeleteCompanyLogo } = useUploadCompanyLogo();
  const { steps, currentStep, onDraftSave, onSubmit } = useListing({
    steps: getSkipperListingSteps(skipperId),
    draftSave,
    submit,
  });
  const stepErrors = currentStep && errors?.[currentStep];
  const initialErrors = typeof stepErrors === 'object' ? stepErrors : undefined;
  return (
    <Formik
      initialValues={crew}
      onSubmit={onSubmit}
      validate={getValidate(currentStep)}
      initialErrors={initialErrors}
      initialTouched={initializeTouched(initialErrors)}
      enableReinitialize
    >
      {({ values, touched, setFieldValue }) => (
        <Form noValidate>
          <LayoutListingWizard
            tabTitle={currentStep ? t(`listing.crew.title.${currentStep}`) : t('listing.crew.title')}
            headerTitle={currentStep ? t(steps[currentStep].label) : undefined}
            errors={errors}
            steps={steps}
            currentStep={currentStep}
            lastVisitedStep={values.step}
            onSaveExit={() => onDraftSave(values, { redirectPath: ROUTES.BUSINESS_LISTINGS })}
            onDraftSave={options => onDraftSave(values, options)}
          >
            {listingValues?.status === Status.REJECTED && <ListingRejectionNotice reason={listingValues.rejectionReason} />}
            {currentStep === CrewStep.STEP_1 && <CrewListingPersonalDetails languagesOptions={commons.languages} />}
            {currentStep === CrewStep.STEP_2 && (
              <CrewListingProfile
                skipperId={skipperId}
                regionsOptions={commons.regions}
                areaGroupsOptions={commons.areaGroups}
                onUploadUserPhoto={onUploadUserPhoto(setFieldValue)}
                onDeleteUserPhoto={onDeleteUserPhoto(values.userPhoto?.id, setFieldValue)}
                onUpload={onUpload}
                onDelete={onDelete}
              />
            )}
            {currentStep === CrewStep.STEP_3 && (
              <CrewListingLicence
                licences={commons.licences}
                generics={commons.generics}
                onAddQualification={onAddQualification(setFieldValue)}
              />
            )}
            {currentStep === CrewStep.STEP_4 && (
              <CrewListingCompanyDetails
                companies={companies}
                countries={commons.countries}
                onUploadLogo={onUploadCompanyLogo(values.company?.id, values.id ?? null, setFieldValue)}
                onDeleteLogo={onDeleteCompanyLogo(values.company?.id, setFieldValue)}
                identityCard={identityCard}
              />
            )}
          </LayoutListingWizard>
        </Form>
      )}
    </Formik>
  );
};

export default withAuth(SkipperListingPage);
