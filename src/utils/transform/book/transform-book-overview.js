import transformOffer from 'utils/transform/transform-offer';
import { transformImage } from 'utils/transform/transform-image';

export function transformBookSkipperOverview(overview) {
  const transformation = {
    id: overview.id,
    name: overview.name,
    types: overview.types,
    requireApproval: overview.requireApproval,
    offer: transformOffer(overview.offer),
  };
  if (overview.userPhoto) {
    transformation.userPhoto = transformImage(overview.userPhoto, 'Profile');
  }
  return transformation;
}
