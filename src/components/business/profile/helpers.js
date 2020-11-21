export const NavItems = [
  { href: '/business/profile/listing/basics', label: 'business.listing.profile.aside.basics' },
  { href: '/business/profile/listing/photo', label: 'business.listing.profile.aside.photo' },
  { href: '/business/profile/listing/details', label: 'business.listing.profile.aside.details' },
  { href: '/business/profile/listing/licence', label: 'business.listing.profile.aside.licence' },
  { href: '/business/profile/listing/availability', label: 'business.listing.profile.aside.availability' },
];

export const StepMappings = {
  basics: {
    back: undefined,
    next: 'photo',
  },
  photo: {
    back: 'basics',
    next: 'details',
  },
  details: {
    back: 'photo',
    next: 'licence',
  },
  licence: {
    back: 'details',
    next: 'availability',
  },
  availability: {
    back: 'licence',
    next: undefined,
  },
};
