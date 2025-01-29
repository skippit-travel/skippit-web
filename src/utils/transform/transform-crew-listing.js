import AccountType from 'utils/vars/commons/AccountType';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getUserPlaceholderImage } from 'utils/media-utils';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import transformCompanyDetails from 'utils/transform/transform-company-details';

const InitialPhone = {
  dialCode: '+30',
  rawValue: '',
  value: '',
};

export function transformQualification(data, getIds = true) {
  return {
    id: data.id,
    qualification: getIds ? data.qualification?.id : data.qualification,
    other: data.other,
    photo: data.photo,
  };
}

export function transformCrewListingCompanies(companies) {
  return companies.map(company => ({
    ...company,
    label: company.registeredName ?? `Company #${company.id} (Draft)`,
    value: company.id,
  }));
}

export function transformCrewListingTeaser(data) {
  return {
    id: data.id,
    status: data.status,
    name: data.name,
    userPhoto: data.userPhoto ?? getUserPlaceholderImage(),
  };
}

export function transformCrewListings(data) {
  return data.map(crew => transformCrewListingTeaser(crew));
}

export default function transformCrewListing(data, t, getIds = true) {
  return {
    id: data.id,
    step: data.step,
    firstName: data.firstName,
    lastName: data.lastName,
    name: data.name ?? '',
    bio: data.bio ?? '',
    phone: data.phone ?? InitialPhone,
    birthday: data.birthday ? new Date(data.birthday) : null,
    licenceTypes: data.licenceTypes ?? [],
    qualifications: data.qualifications?.map(assoc => transformQualification(assoc, getIds)),
    // (STD-54) Initialize types to skipper since we don't have any other products yet
    // TODO: Implement properly when we add more products
    types: data.types ?? [AccountType.SKIPPER],
    tags: (getIds ? data.tags?.map(tag => tag.id) : data.tags?.map(tag => ({ value: tag.id, label: t(tag.title) }))) ?? [],
    languages:
      (getIds ? data.languages?.map(lang => lang.id) : data.languages?.map(lang => ({ value: lang.id, label: t(lang.description) }))) ?? [],
    regions: (getIds ? data.regions?.map(ag => ag.id) : data.regions?.map(region => ({ value: region.id, label: region.name }))) ?? [],
    areaGroups: (getIds ? data.areaGroups?.map(ag => ag.id) : data.areaGroups?.map(ag => ({ value: ag.id, label: t(ag.code) }))) ?? [],
    userPhoto: data.userPhoto,
    galleryPhotos: data.galleryPhotos?.filter(photo => photo.uploadType === UploadType.GALLERY) ?? [],
    company: data.company ? transformCompanyDetails(data.company) : CompanyInitialValues,
  };
}
