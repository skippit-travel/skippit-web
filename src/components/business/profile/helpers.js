import ROUTES from 'utils/vars/routes';

export const ProfileListingSteps = {
  licence: {
    label: 'business.listing.profile.aside.licence',
    path: ROUTES.BUSINESS_PROFILE_LISTING_LICENCE,
    back: undefined,
    next: ROUTES.BUSINESS_PROFILE_LISTING_BASICS,
  },
  basics: {
    label: 'business.listing.profile.aside.basics',
    path: ROUTES.BUSINESS_PROFILE_LISTING_BASICS,
    back: ROUTES.BUSINESS_PROFILE_LISTING_LICENCE,
    next: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
  },
  details: {
    label: 'business.listing.profile.aside.details',
    path: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
    back: ROUTES.BUSINESS_PROFILE_LISTING_BASICS,
    next: ROUTES.BUSINESS_PROFILE_LISTING_PHOTOS,
  },
  photos: {
    label: 'business.listing.profile.aside.photos',
    path: ROUTES.BUSINESS_PROFILE_LISTING_PHOTOS,
    back: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
    next: ROUTES.BUSINESS_LISTINGS,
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
