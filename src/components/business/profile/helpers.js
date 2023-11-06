import ROUTES from 'utils/vars/routes';

export const ProfileListingSteps = {
  personal: {
    label: 'listing.crew.aside.personal',
    path: ROUTES.BUSINESS_LISTING_CREW_PERSONAL,
    back: undefined,
    next: ROUTES.BUSINESS_LISTING_CREW_PROFILE,
    isFirst: true,
  },
  profile: {
    label: 'listing.crew.aside.profile',
    path: ROUTES.BUSINESS_LISTING_CREW_PROFILE,
    back: ROUTES.BUSINESS_LISTING_CREW_PERSONAL,
    next: ROUTES.BUSINESS_PROFILE_LISTING_LICENCE,
  },
  licence: {
    label: 'listing.crew.aside.licence',
    path: ROUTES.BUSINESS_PROFILE_LISTING_LICENCE,
    back: ROUTES.BUSINESS_LISTING_CREW_PROFILE,
    next: ROUTES.BUSINESS_LISTINGS,
    isLast: true,
  },
  // basics: {
  //   label: 'business.listing.profile.aside.basics',
  //   path: ROUTES.BUSINESS_PROFILE_LISTING_BASICS,
  //   back: ROUTES.BUSINESS_PROFILE_LISTING_LICENCE,
  //   next: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
  // },
  // details: {
  //   label: 'business.listing.profile.aside.details',
  //   path: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
  //   back: ROUTES.BUSINESS_PROFILE_LISTING_BASICS,
  //   next: ROUTES.BUSINESS_PROFILE_LISTING_PHOTOS,
  // },
  // photos: {
  //   label: 'business.listing.profile.aside.photos',
  //   path: ROUTES.BUSINESS_PROFILE_LISTING_PHOTOS,
  //   back: ROUTES.BUSINESS_PROFILE_LISTING_DETAILS,
  //   next: ROUTES.BUSINESS_LISTINGS,
  // },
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
