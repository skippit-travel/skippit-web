import { isAdult } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { parsePhoneNumber } from 'awesome-phonenumber';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import { CompanyEmpty } from 'utils/helpers/listing/company-helpers';
import type CompanyDef from 'utils/shapes/general/CompanyDef';
import type PhoneDef from 'utils/shapes/general/PhoneDef';
import type { ImageDef } from 'utils/shapes/general/ImageShape';

type Errors = Record<string, string>;

export type CrewFormValues = {
  step: CrewStep;
  firstName: string;
  lastName: string;
  birthday: Date | null;
  phone?: PhoneDef;
  languages: number[];
  userPhoto?: ImageDef | null;
  bio: string;
  galleryPhotos?: ImageDef[];
  regions: number[];
  areaGroups?: number[];
  tags?: number[];
  licenceTypes?: string[];
  qualifications?: { id?: number; qualification?: number; other?: string; photo?: ImageDef }[];
  company: Partial<CompanyDef>;
};

export type IdentityCardValues = { front?: File | null; back?: File | null };

type STEP_DEF = {
  order: number;
  label: string;
  path: string;
  back?: string;
  next?: string;
  isFirst?: boolean;
  isLast?: boolean;
};

export function getSkipperListingSteps(id: number | string) {
  return {
    [CrewStep.STEP_1]: {
      order: 1,
      label: 'listing.crew.aside.personal',
      path: ROUTES.LISTING_CREW_PERSONAL(id),
      back: undefined,
      next: ROUTES.LISTING_CREW_PROFILE(id),
      isFirst: true,
    },
    [CrewStep.STEP_2]: {
      order: 2,
      label: 'listing.crew.aside.profile',
      path: ROUTES.LISTING_CREW_PROFILE(id),
      back: ROUTES.LISTING_CREW_PERSONAL(id),
      next: ROUTES.LISTING_CREW_LICENCE(id),
    },
    [CrewStep.STEP_3]: {
      order: 3,
      label: 'listing.crew.aside.licence',
      path: ROUTES.LISTING_CREW_LICENCE(id),
      back: ROUTES.LISTING_CREW_PROFILE(id),
      next: ROUTES.LISTING_CREW_COMPANY(id),
    },
    [CrewStep.STEP_4]: {
      order: 4,
      label: 'listing.crew.aside.company',
      path: ROUTES.LISTING_CREW_COMPANY(id),
      back: ROUTES.LISTING_CREW_LICENCE(id),
      next: ROUTES.LISTING_CREW_AVAILABILITY(id),
      isLast: true,
    },
  };
}

export const getSkipperListingUrl = (id: number | string): string =>
  Object.values(getSkipperListingSteps(id)).filter((step: STEP_DEF) => step.isFirst)[0].path;

export const getSkipperListingLastStep = (id: number | string): STEP_DEF =>
  Object.values(getSkipperListingSteps(id)).filter((step: STEP_DEF) => step.isLast)[0];

export const CrewInitialValues = {
  id: undefined,
  step: CrewStep.STEP_1,
  types: [],

  firstName: '',
  lastName: '',
  birthday: null,
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  languages: [],

  userPhoto: null,
  bio: '',
  galleryPhotos: [],
  regions: [],
  areaGroups: [],
  tags: [],

  licenceTypes: [],
  qualifications: [],

  company: CompanyEmpty,
};

export function getValidate(step: CrewStep) {
  if (CrewStep.STEP_1 === step) {
    return (values: CrewFormValues) => {
      const errors: Errors = {};
      if (!values.firstName) errors['firstName'] = 'listing.crew.STEP_1.firstName.null';
      if (!values.lastName) errors['lastName'] = 'listing.crew.STEP_1.lastName.null';
      if (!values.birthday) errors['birthday'] = 'listing.crew.STEP_1.birthday.null';
      else if (!isAdult(values.birthday)) errors['birthday'] = 'listing.crew.STEP_1.birthday.not.adult';
      if (!values.phone?.rawValue) {
        errors['phone'] = 'listing.crew.STEP_1.phone.null';
      } else {
        const pn = parsePhoneNumber(`+${values.phone.value}`);
        if (!pn.valid) errors['phone'] = 'listing.crew.STEP_1.phone.invalid';
      }
      if (!values.languages.length) errors['languages'] = 'listing.crew.STEP_1.languages.null';
      return errors;
    };
  }
  if (CrewStep.STEP_2 === step) {
    return (values: CrewFormValues) => {
      const errors: Errors = {};
      if (!values.userPhoto?.id) errors['userPhoto'] = 'listing.crew.STEP_2.userPhoto.null';
      if (!values.bio) errors['bio'] = 'listing.crew.STEP_2.bio.null';
      if (!values.galleryPhotos?.length) errors['galleryPhotos'] = 'listing.crew.STEP_2.galleryPhotos.null';
      if (!values.regions.length) errors['regions'] = 'listing.crew.STEP_2.regions.null';
      return errors;
    };
  }
  if (CrewStep.STEP_3 === step) {
    return (values: CrewFormValues) => {
      const errors: Errors = {};
      if (!values.licenceTypes?.length) errors['licenceTypes'] = 'listing.crew.STEP_3.licenceTypes.null';
      if (!values.qualifications?.length) errors['qualifications'] = 'listing.crew.STEP_3.qualifications.null';
      return errors;
    };
  }
  if (CrewStep.STEP_4 === step) {
    return (values: CrewFormValues) => {
      const errors: { company: Errors } = { company: {} };
      if (!values.company.registeredName) errors['company']['registeredName'] = 'listing.crew.STEP_4.company.registeredName.null';
      if (!values.company.brandName) errors['company']['brandName'] = 'listing.crew.STEP_4.company.brandName.null';
      if (!values.company.country?.id) errors['company']['country'] = 'listing.crew.STEP_4.company.country.null';
      if (!values.company.city) errors['company']['city'] = 'listing.crew.STEP_4.company.city.null';
      if (!values.company.zip) errors['company']['zip'] = 'listing.crew.STEP_4.company.zip.null';
      if (!values.company.address) errors['company']['address'] = 'listing.crew.STEP_4.company.address.null';
      if (!values.company.phone?.rawValue) {
        errors['company']['phone'] = 'listing.crew.STEP_4.company.phone.null';
      } else {
        const pn = parsePhoneNumber(`+${values.company.phone.value}`);
        if (!pn.valid) errors['company']['phone'] = 'listing.crew.STEP_4.company.phone.invalid';
      }
      if (!values.company.email) errors['company']['email'] = 'listing.crew.STEP_4.company.email.null';
      if (!values.company.vatCode) errors['company']['vatCode'] = 'listing.crew.STEP_4.company.vatCode.null';
      if (!values.company.vatNumber) errors['company']['vatNumber'] = 'listing.crew.STEP_4.company.vatNumber.null';
      if (!values.company.directorName) errors['company']['directorName'] = 'listing.crew.STEP_4.company.directorName.null';
      return Object.keys(errors.company).length ? errors : {};
    };
  }
}

export function transformValues(values: CrewFormValues) {
  return {
    ...values,
    qualifications: values.qualifications?.map(assoc => ({
      id: assoc.id,
      other: assoc.other,
      qualification: assoc.qualification ? { id: assoc.qualification } : undefined,
    })),
    languages: values.languages?.map((id: number) => ({ id })),
    regions: values.regions?.map((id: number) => ({ id })),
    areaGroups: values.areaGroups?.map((id: number) => ({ id })),
    tags: values.tags?.map((id: number) => ({ id })),
    company: CrewStep.STEP_4 === values.step ? values.company : undefined,
  };
}

export function validateIdentityCard(values: IdentityCardValues) {
  const errors: Errors = {};
  if (!values.front) errors.front = 'listing.crew.identity.card.front.required';
  if (!values.back) errors.back = 'listing.crew.identity.card.back.required';
  return errors;
}
