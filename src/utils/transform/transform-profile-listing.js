import AccountType from 'utils/vars/commons/AccountType';
import { UploadType } from 'utils/vars/commons/file-vars';

const InitialPhone = {
  dialCode: '+30',
  rawValue: '',
  value: '',
};

export default function transformProfileListing(data, getIds = true) {
  return {
    id: data.id,
    licenceTypes: data.licenceTypes ?? [],
    qualifications: data.qualifications?.map(qualification => ({
      id: qualification.id,
      licenceType: qualification.licenceType,
      licence: qualification.licence?.id,
      other: qualification.other,
    })),
    name: data.name ?? '',
    bio: data.bio ?? '',
    phone: data.phone ?? InitialPhone,
    birthday: data.birthday ? new Date(data.birthday) : null,
    // (STD-54) Initialize types to skipper since we don't have any other products yet
    // TODO: Implement properly when we add more products
    types: data.types ?? [AccountType.SKIPPER],
    tags: (getIds ? data.tags?.map(tag => tag.id) : data.tags) ?? [],
    languages: (getIds ? data.languages?.map(lang => lang.id) : data.languages) ?? [],
    areaGroups: (getIds ? data.areaGroups?.map(ag => ag.id) : data.areaGroups) ?? [],
    licencePhotos: data.licencePhotos?.filter(photo => photo.uploadType === UploadType.LICENCE) ?? [],
    galleryPhotos: data.galleryPhotos?.filter(photo => photo.uploadType === UploadType.ACCOUNT) ?? [],
  };
}
