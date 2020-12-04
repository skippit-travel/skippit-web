import { PhotoType } from 'utils/common-utils';

export default function transformProfileListing(data) {
  return {
    firstName: data.firstName ?? '',
    lastName: data.lastName ?? '',
    bio: data.bio ?? '',
    phone: data.phone ?? '',
    birthday: data.birthday ?? null,
    profilePhotos: data.photos?.filter(photo => photo.type === PhotoType.PROFILE) ?? [],
    types: data.types ?? [],
    languages: data.languages?.map(lang => lang.id) ?? [],
    areaGroups: data.areaGroups?.map(ag => ag.id) ?? [],
    licences: data.licences?.map(l => l.id) ?? [],
    licencePhotos: data.photos?.filter(photo => photo.type === PhotoType.LICENCE) ?? [],
    legal: {
      companyName: data.legal?.companyName ?? '',
      activity: data.legal?.activity ?? '',
      taxpayerId: data.legal?.taxpayerId ?? '',
      taxAuthority: data.legal?.taxAuthority ?? '',
      address: data.legal?.address ?? '',
      // phone: data.legal?.phone ?? '',
      iban: data.legal?.iban ?? '',
    },
  };
}
