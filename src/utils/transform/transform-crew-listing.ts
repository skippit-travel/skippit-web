import type { Translate } from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';
import CrewStep from 'utils/vars/product/crew/crew-step';
import AccountType from 'utils/vars/commons/account-type';
import { UploadType } from 'utils/vars/commons/file-vars';
import type CompanyDef from 'utils/shapes/general/company-def';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import type { SkipperQualificationDef } from 'utils/shapes/commons/qualification-def';
import type { ListingSkipperDef } from 'utils/shapes/product/skipper-def';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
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

export function transformQualification(data: SkipperQualificationDef) {
  return {
    id: data.id,
    qualification: data.qualification?.id,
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

function transformCrewListingCommon(data: ApiCrewListing) {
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
    // (STD-54) Initialize types to skipper since we don't have any other products yet
    // TODO: Implement properly when we add more products
    types: data.types ?? [AccountType.SKIPPER],
    userPhoto: data.userPhoto,
    galleryPhotos: data.galleryPhotos?.filter(photo => photo.uploadType === UploadType.GALLERY) ?? [],
    company: data.company ? transformCompanyDetails(data.company) : CompanyInitialValues,
  };
}

export default function transformCrewListing(data: ApiCrewListing): CrewFormValues {
  return {
    ...transformCrewListingCommon(data),
    qualifications: data.qualifications?.map(transformQualification),
    tags: data.tags?.map(tag => tag.id) ?? [],
    languages: data.languages?.flatMap(lang => (lang.id === '' ? [] : [lang.id])) ?? [],
    regions: data.regions?.map(region => region.id) ?? [],
    areaGroups: data.areaGroups?.map(ag => ag.id) ?? [],
  };
}

export function transformCrewListingView(data: ApiCrewListing, t: Translate) {
  return {
    ...transformCrewListingCommon(data),
    qualifications: data.qualifications ?? [],
    tags: data.tags?.map(tag => ({ value: tag.id, label: t(tag.title) })) ?? [],
    languages: data.languages?.map(lang => ({ value: lang.id, label: t(lang.description ?? lang.code) })) ?? [],
    regions: data.regions?.map(region => ({ value: region.id, label: region.name })) ?? [],
    areaGroups: data.areaGroups?.map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [],
  };
}

export type CrewListingView = ReturnType<typeof transformCrewListingView>;
