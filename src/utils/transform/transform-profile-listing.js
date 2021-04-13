import { UploadType } from 'utils/vars/commons/file-vars';

const InitialPhone = {
  dialCode: '+30',
  rawValue: '',
  value: '',
};

export default function transformProfileListing(data) {
  return {
    licences: data.licences?.map(l => l.id) ?? [],
    licencePhotos: data.photos?.filter(photo => photo.uploadType === UploadType.LICENCE) ?? [],
    licenceTypes: data.licenceTypes ?? [],
    qualifications: data.qualifications?.map(qualification => ({
      id: qualification.id,
      licenceType: qualification.licenceType,
      licence: qualification.licence?.id,
      other: qualification.other,
    })),
    firstName: data.firstName ?? '',
    lastName: data.lastName ?? '',
    bio: data.bio ?? '',
    phone: data.phone ?? InitialPhone,
    birthday: data.birthday ? new Date(data.birthday) : null,
    legal: {
      companyName: data.legal?.companyName ?? '',
      activity: data.legal?.activity ?? '',
      taxpayerId: data.legal?.taxpayerId ?? '',
      taxAuthority: data.legal?.taxAuthority ?? '',
      address: data.legal?.address ?? '',
      // phone: data.legal?.phone ?? '',
      iban: data.legal?.iban ?? '',
    },
    types: data.types ?? [],
    profilePhotos: data.photos?.filter(photo => photo.uploadType === UploadType.PROFILE) ?? [],
    languages: data.languages?.map(lang => lang.id) ?? [],
    areaGroups: data.areaGroups?.map(ag => ag.id) ?? [],
    tags: data.tags?.map(tag => tag.id) ?? [],
  };
}
