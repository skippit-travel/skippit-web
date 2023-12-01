import ROUTES from 'utils/vars/routes';

export const ProfileListingSteps = {
  personal: {
    label: 'listing.crew.aside.personal',
    path: ROUTES.LISTING_CREW_PERSONAL,
    back: undefined,
    next: ROUTES.LISTING_CREW_PROFILE,
    isFirst: true,
  },
  profile: {
    label: 'listing.crew.aside.profile',
    path: ROUTES.LISTING_CREW_PROFILE,
    back: ROUTES.LISTING_CREW_PERSONAL,
    next: ROUTES.LISTING_CREW_LICENCE,
  },
  licence: {
    label: 'listing.crew.aside.licence',
    path: ROUTES.LISTING_CREW_LICENCE,
    back: ROUTES.LISTING_CREW_PROFILE,
    next: ROUTES.LISTINGS,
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
