import transformOffer from 'utils/transform/transform-offer';
import { getUserPlaceholderImage } from 'utils/media-utils';
import { transformImage, transformImages } from 'utils/transform/transform-image';
import { transformQualificationAssocs } from 'utils/transform/commons/transform-qualification';

export function transformProfileTeaser(teaser) {
  const transformation = {
    id: teaser.id,
    name: teaser.name,
    types: teaser.types,
    insertedAt: teaser.insertedAt,
    completedTrips: teaser.completedTrips,
    offer: transformOffer(teaser.offer),
  };
  if (teaser.userPhoto) {
    transformation.userPhoto = transformImage(teaser.userPhoto, 'Profile');
  }
  return transformation;
}

export function transformProfile(profile) {
  const transformation = {
    id: profile.id,
    status: profile.status,
    insertedAt: profile.insertedAt,
    name: profile.name,
    bio: profile.bio,
    tags: profile.tags,
    types: profile.types,
    languages: profile.languages,
    areaGroups: profile.areaGroups,
    licenceTypes: profile.licenceTypes,
    userPhoto: transformImage(profile.userPhoto) ?? getUserPlaceholderImage(),
    galleryPhotos: transformImages(profile.galleryPhotos),
    completedTrips: profile.completedTrips,
    requireApproval: profile.requireApproval,
  };
  if (profile.qualifications?.length) {
    transformation.qualifications = transformQualificationAssocs(profile.qualifications);
  }
  return transformation;
}
