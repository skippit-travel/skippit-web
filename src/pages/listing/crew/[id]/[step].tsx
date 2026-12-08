import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { Form, Formik } from 'formik';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/useUpload';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import { initializeTouched } from 'utils/listing-helpers';
import useListing from 'components/layout/listing/useListing';
import useUploadCompanyLogo from 'hooks/file/useUploadCompanyLogo';
import useCrewListing from 'components/business/profile/useCrewListing';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import CrewListingProfile from 'components/business/profile/CrewListingProfile';
import CrewListingLicence from 'components/business/profile/CrewListingLicence';
import { getValidate, getSkipperListingSteps } from 'utils/helpers/listing/crew-helpers';
import CrewListingCompanyDetails from 'components/business/profile/CrewListingCompanyDetails';
import CrewListingPersonalDetails from 'components/business/profile/CrewListingPersonalDetails';
import styles from 'pages/listing/crew/[id]/SkipperListingPage.module.scss';

const SkipperListingPage = () => {
  const { t } = useI18n();
  const { id } = useRouter().query;
  const skipperId = Number(id);
  const { onUpload, onDelete } = useUpload();
  // prettier-ignore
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
        <Form className={styles.listingForm}>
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
            {currentStep === CrewStep.STEP_1 && <CrewListingPersonalDetails languagesOptions={commons.languages} />}
            {currentStep === CrewStep.STEP_2 && (
              <CrewListingProfile
                skipperId={skipperId}
                regionsOptions={commons.regions}
                areaGroupsOptions={commons.areaGroups}
                onUploadUserPhoto={onUploadUserPhoto(setFieldValue)}
                onDeleteUserPhoto={onDeleteUserPhoto(setFieldValue)}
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
