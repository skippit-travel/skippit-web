import { PhotoType } from 'utils/common-utils';

export default function transformProfileListing(data) {
  return {
    firstName: data.firstName ?? '',
    lastName: data.lastName ?? '',
    bio: data.bio ?? '',
    phone: data.phone ?? '',
    birthday: data.birthday ? new Date(data.birthday) : null,
    firstAid: data.firstAid ?? false,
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
    qualifications: data.qualifications?.map(qualification => ({
      id: qualification.id,
      licenceType: qualification.licenceType,
      licence: qualification.licence?.id,
      other: qualification.other,
    })),
    profilePhotos: data.photos?.filter(photo => photo.type === PhotoType.PROFILE) ?? [],
    languages: data.languages?.map(lang => lang.id) ?? [],
    areaGroups: data.areaGroups?.map(ag => ag.id) ?? [],
    licences: data.licences?.map(l => l.id) ?? [],
    licencePhotos: data.photos?.filter(photo => photo.type === PhotoType.LICENCE) ?? [],
  };
}
