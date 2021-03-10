import transformOffer from 'utils/transform/transform-offer';
import { transformImage, transformImages } from 'utils/transform/transform-image';
import { transformQualifications } from 'utils/transform/commons/transform-qualification';

export function transformProfileTeaser(teaser) {
  return {
    id: teaser.id,
    name: teaser.name,
    types: teaser.types,
    profilePhoto: transformImage(teaser.profilePhoto, 'Profile'),
    offer: transformOffer(teaser.offer),
  };
}

export function transformProfile(profile) {
  return {
    id: profile.id,
    name: profile.name,
    bio: profile.bio,
    types: profile.types,
    languages: profile.languages,
    areaGroups: profile.areaGroups,
    licenceTypes: profile.licenceTypes,
    qualifications: transformQualifications(profile.qualifications),
    photos: transformImages(profile.photos, 'Profile'),
    documents: profile.documents,
    requireApproval: profile.requireApproval,
  };
}
