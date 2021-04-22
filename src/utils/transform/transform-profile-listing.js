import { UploadType } from 'utils/vars/commons/file-vars';

const InitialPhone = {
  dialCode: '+30',
  rawValue: '',
  value: '',
};

export default function transformProfileListing(data, getIds = true) {
  return {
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
    types: data.types ?? [],
    tags: (getIds ? data.tags?.map(tag => tag.id) : data.tags) ?? [],
    languages: (getIds ? data.languages?.map(lang => lang.id) : data.languages) ?? [],
    areaGroups: (getIds ? data.areaGroups?.map(ag => ag.id) : data.areaGroups) ?? [],
    licencePhotos: data.licencePhotos?.filter(photo => photo.uploadType === UploadType.LICENCE) ?? [],
    galleryPhotos: data.galleryPhotos?.filter(photo => photo.uploadType === UploadType.ACCOUNT) ?? [],
  };
}
