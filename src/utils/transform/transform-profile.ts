import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import SkipperDef, { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import { transformQualificationAssocs } from 'utils/transform/commons/transform-qualification';

export function transformProfileTeaser(teaser: SkipperTeaserDef): SkipperTeaserDef {
  return {
    id: teaser.id,
    type: teaser.type,
    name: teaser.name,
    types: teaser.types,
    insertedAt: teaser.insertedAt,
    completedTrips: teaser.completedTrips,
    offer: transformOffer(teaser.offer),
    priceBasis: teaser.priceBasis,
    user: transformUser(teaser.user),
  };
}

export function transformProfile(profile: SkipperDef): SkipperDef {
  return {
    id: profile.id,
    type: profile.type,
    status: profile.status,
    requireApproval: profile.requireApproval,
    insertedAt: profile.insertedAt,
    name: profile.name,
    bio: profile.bio,
    tags: profile.tags,
    types: profile.types,
    languages: profile.languages,
    departureAreas: profile.departureAreas,
    cruisingAreas: profile.cruisingAreas,
    licenceTypes: profile.licenceTypes,
    galleryPhotos: profile.galleryPhotos,
    cv: profile.cv,
    user: transformUser(profile.user),
    completedTrips: profile.completedTrips,
    qualifications: profile.qualifications?.length ? transformQualificationAssocs(profile.qualifications) : undefined,
  };
}
