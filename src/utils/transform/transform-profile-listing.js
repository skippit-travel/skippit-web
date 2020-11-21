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
  };
}
