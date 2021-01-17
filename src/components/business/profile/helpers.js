export const ProfileListingSteps = {
  licence: {
    label: 'business.listing.profile.aside.licence',
    path: '/business/profile/listing/licence',
    back: undefined,
    next: 'basics',
  },
  basics: {
    label: 'business.listing.profile.aside.basics',
    path: '/business/profile/listing/basics',
    back: 'licence',
    next: 'details',
  },
  details: {
    label: 'business.listing.profile.aside.details',
    path: '/business/profile/listing/details',
    back: 'basics',
    next: 'legal',
  },
  legal: {
    label: 'business.listing.profile.aside.legal',
    path: '/business/profile/listing/legal',
    back: 'details',
    next: 'extras',
  },
  // extras: {
  //   label: 'business.listing.profile.aside.extras',
  //   path: '/business/profile/listing/extras',
  //   back: 'legal',
  //   next: 'availability',
  // },
  availability: {
    label: 'business.listing.profile.aside.availability',
    path: '/business/profile/listing/availability',
    back: 'extras',
    next: undefined,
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
