import type { Translate } from 'i18n/useI18n';
import Status from 'utils/vars/commons/Status';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import AccountType from 'utils/vars/commons/AccountType';
import { UploadType } from 'utils/vars/commons/file-vars';
import type CompanyDef from 'utils/shapes/general/CompanyDef';
import type { ImageUrls } from 'utils/shapes/general/ImageShape';
import type { SkipperQualificationDef } from 'utils/shapes/commons/QualificationDef';
import type { ListingSkipperDef } from 'utils/shapes/product/SkipperDef';
import { getUserPlaceholderImage } from 'utils/media-utils';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import transformCompanyDetails from 'utils/transform/transform-company-details';

export type ApiCrewListing = Partial<ListingSkipperDef> & Pick<ListingSkipperDef, 'id' | 'firstName' | 'lastName'> & { step: CrewStep };
export type CrewListingTeaserDef = { id: number; status: Status; name: string; userPhoto?: ImageUrls };

const InitialPhone = {
  dialCode: '+30',
  rawValue: '',
  value: '',
};

export function transformQualification(data: SkipperQualificationDef, getIds = true) {
  return {
    id: data.id,
    qualification: getIds ? data.qualification?.id : data.qualification,
    other: data.other,
    photo: data.photo,
  };
}

export function transformCrewListingCompanies(companies: CompanyDef[]) {
  return companies.map(company => ({
    ...company,
    label: company.registeredName ?? `Company #${company.id} (Draft)`,
    value: company.id,
  }));
}

function transformCrewListingTeaser(data: CrewListingTeaserDef): CrewListingTeaserDef & { userPhoto: ImageUrls } {
  return {
    id: data.id,
    status: data.status,
    name: data.name,
    userPhoto: data.userPhoto ?? getUserPlaceholderImage(),
  };
}

export function transformCrewListings(data: CrewListingTeaserDef[]) {
  return data.map(crew => transformCrewListingTeaser(crew));
}

export default function transformCrewListing(data: ApiCrewListing, t: Translate, getIds = true) {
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
      (getIds ? data.languages?.map(lang => lang.id) : data.languages?.map(lang => ({ value: lang.id, label: t(lang.description ?? lang.code) }))) ?? [],
    regions: (getIds ? data.regions?.map(ag => ag.id) : data.regions?.map(region => ({ value: region.id, label: region.name }))) ?? [],
    areaGroups: (getIds ? data.areaGroups?.map(ag => ag.id) : data.areaGroups?.map(ag => ({ value: ag.id, label: t(ag.code) }))) ?? [],
    userPhoto: data.userPhoto,
    galleryPhotos: data.galleryPhotos?.filter(photo => photo.uploadType === UploadType.GALLERY) ?? [],
    company: data.company ? transformCompanyDetails(data.company) : CompanyInitialValues,
  };
}
