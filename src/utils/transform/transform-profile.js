import transformOffer from 'utils/transform/transform-offer';

export function transformProfileTeaser(teaser) {
  return {
    id: teaser.id,
    name: teaser.name,
    types: teaser.types,
    offer: transformOffer(teaser.offer),
  };
}

export function transformProfile(profile) {
  return {
    id: profile.id,
    name: profile.name,
  };
}
