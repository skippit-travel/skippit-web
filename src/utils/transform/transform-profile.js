import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import { transformQualificationAssocs } from 'utils/transform/commons/transform-qualification';

export function transformProfileTeaser(teaser) {
  return {
    id: teaser.id,
    type: teaser.type,
    name: teaser.name,
    types: teaser.types,
    insertedAt: teaser.insertedAt,
    completedTrips: teaser.completedTrips,
    offer: transformOffer(teaser.offer),
    user: transformUser(teaser.user),
  };
}

export function transformProfile(profile) {
  const transformation = {
    id: profile.id,
    type: profile.type,
    status: profile.status,
    insertedAt: profile.insertedAt,
    name: profile.name,
    bio: profile.bio,
    tags: profile.tags,
    types: profile.types,
    languages: profile.languages,
    areaGroups: profile.areaGroups,
    licenceTypes: profile.licenceTypes,
    galleryPhotos: profile.galleryPhotos,
    // galleryPhotos: transformImages(profile.galleryPhotos),
    user: transformUser(profile.user),
    completedTrips: profile.completedTrips,
    requireApproval: profile.requireApproval,
  };
  if (profile.qualifications?.length) {
    transformation.qualifications = transformQualificationAssocs(profile.qualifications);
  }
  return transformation;
}
