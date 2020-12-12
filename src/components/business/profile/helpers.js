export const navItems = [
  { href: '/business/profile/listing/licence', label: 'business.listing.profile.aside.licence' },
  { href: '/business/profile/listing/basics', label: 'business.listing.profile.aside.basics' },
  // { href: '/business/profile/listing/photo', label: 'business.listing.profile.aside.photo' },
  { href: '/business/profile/listing/details', label: 'business.listing.profile.aside.details' },
  { href: '/business/profile/listing/legal', label: 'business.listing.profile.aside.legal' },
  { href: '/business/profile/listing/extras', label: 'business.listing.profile.aside.extras' },
  { href: '/business/profile/listing/availability', label: 'business.listing.profile.aside.availability' },
];

export const stepMappings = {
  licence: {
    back: undefined,
    next: 'basics',
    fields: {
      licences: values => (values.licences.length === 0 ? 'Select at least one licence!' : undefined),
      licencePhotos: () => {},
    },
  },
  basics: {
    back: 'licence',
    next: 'photo',
    fields: {
      bio: values => (!values.bio ? 'Bio is required' : undefined),
      phone: values => (!values.phone ? 'Phone is required' : undefined),
      birthday: values => (!values.birthday ? 'Birthday is required!' : undefined),
    },
  },
  photo: {
    back: 'basics',
    next: 'details',
    fields: {
      profilePhotos: () => {},
    },
  },
  details: {
    back: 'photo',
    next: 'legal',
    fields: {
      types: values => (values.types.length === 0 ? 'Select at least one type!' : undefined),
      languages: values => (values.languages.length === 0 ? 'Select at least one language!' : undefined),
      areaGroups: values => (values.areaGroups.length === 0 ? 'Select at least one working area!' : undefined),
    },
  },
  legal: {
    back: 'details',
    next: 'extras',
  },
  extras: {
    back: 'legal',
    next: 'availability',
  },
  availability: {
    back: 'extras',
    next: undefined,
  },
};

export const getStepData = (data, step) => {
  const { fields } = stepMappings[step];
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
