import ROUTES from 'utils/vars/routes';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import { CompanyEmpty } from 'utils/helpers/listing/company-helpers';

export const ProfileListingSteps = {
  [CrewStep.STEP_1]: {
    order: 1,
    label: 'listing.crew.aside.personal',
    path: ROUTES.LISTING_CREW_PERSONAL,
    back: undefined,
    next: ROUTES.LISTING_CREW_PROFILE,
    isFirst: true,
  },
  [CrewStep.STEP_2]: {
    order: 2,
    label: 'listing.crew.aside.profile',
    path: ROUTES.LISTING_CREW_PROFILE,
    back: ROUTES.LISTING_CREW_PERSONAL,
    next: ROUTES.LISTING_CREW_LICENCE,
  },
  [CrewStep.STEP_3]: {
    order: 3,
    label: 'listing.crew.aside.licence',
    path: ROUTES.LISTING_CREW_LICENCE,
    back: ROUTES.LISTING_CREW_PROFILE,
    next: ROUTES.LISTING_CREW_COMPANY,
  },
  [CrewStep.STEP_4]: {
    order: 4,
    label: 'listing.crew.aside.company',
    path: ROUTES.LISTING_CREW_COMPANY,
    back: ROUTES.LISTING_CREW_LICENCE,
    next: ROUTES.BUSINESS_LISTINGS,
    isLast: true,
  },
};

export const getStepData = (data, step) => {
  const { fields } = ProfileListingSteps[step];
  const stepData = {};
  Object.keys(fields).forEach(field => {
    stepData[field] = data[field];
  });
  const stepValidate = values => {
    const errors = {};
    Object.keys(fields).forEach(field => {
      const error = fields[field](values);
      if (error) errors[field] = error;
    });
    return errors;
  };
  return {
    data: stepData,
    validate: stepValidate,
  };
};

export const CrewInitialValues = {
  id: undefined,
  step: CrewStep.STEP_1,
  types: [],

  // Personal Details
  firstName: '',
  lastName: '',
  birthday: null,
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  languages: [],

  // Profile
  userPhoto: null,
  bio: '',
  galleryPhotos: [],
  areaGroups: [],
  tags: [],

  // Licence
  licenceTypes: [],
  qualifications: [],

  company: CompanyEmpty,
};

export function getValidate(step) {
  if (CrewStep.STEP_1 === step) {
    return values => {
      const errors = {};
      if (!values.firstName) errors['firstName'] = 'listing.crew.STEP_1.firstName.null';
      if (!values.lastName) errors['lastName'] = 'listing.crew.STEP_1.lastName.null';
      if (!values.lastName) errors['lastName'] = 'listing.crew.STEP_1.lastName.null';
      if (!values['phone.value']) errors['phone.value'] = 'listing.crew.STEP_1.phone.null';
      if (!values.languages.length) errors['languages'] = 'listing.crew.STEP_1.languages.null';
      return errors;
    }
  }
  if (CrewStep.STEP_2 === step) {
    return values => {
      const errors = {};
      if (!values.userPhoto?.id) errors['userPhoto'] = 'listing.crew.STEP_2.userPhoto.null';
      if (!values.bio) errors['bio'] = 'listing.crew.STEP_2.bio.null';
      if (!values.galleryPhotos?.length) errors['galleryPhotos'] = 'listing.crew.STEP_2.galleryPhotos.null';
      if (!values.areaGroups.length) errors['areaGroups'] = 'listing.crew.STEP_2.areaGroups.null';
      // if (!values.tags) errors['tags'] = 'listing.crew.STEP_2.tags.null';
      return errors;
    }
  }
  if (CrewStep.STEP_3 === step) {
    return values => {
      const errors = {};
      if (!values.licenceTypes?.length) errors['licenceTypes'] = 'listing.crew.STEP_3.licenceTypes.null';
      if (!values.qualifications?.length) errors['qualifications'] = 'listing.crew.STEP_3.qualifications.null';
      return errors;
    }
  }
}

export function transformValues(values) {
  return {
    ...values,
    qualifications: values.qualifications?.map(assoc => ({
      id: assoc.id,
      other: assoc.other,
      qualification: assoc.qualification ? { id: assoc.qualification } : undefined,
    })),
    languages: values.languages?.map(id => ({ id })),
    areaGroups: values.areaGroups?.map(id => ({ id })),
    tags: values.tags?.map(id => ({ id })),
    company: CrewStep.STEP_4 === values.step ? values.company : undefined,
  };
}

export function validateIdentityCard(values) {
  const errors = {};
  if (!values.front) errors.front = 'listing.crew.identity.card.front.required';
  if (!values.back) errors.back = 'listing.crew.identity.card.back.required';
  return errors;
}
