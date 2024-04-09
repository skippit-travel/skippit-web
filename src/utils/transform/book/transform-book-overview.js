import transformOffer from 'utils/transform/transform-offer';
import { transformProfileTeaser } from 'utils/transform/transform-profile';

export function transformBookSkipperOverview(overview) {
  return {
    crew: transformProfileTeaser(overview.crew),
    offer: transformOffer(overview.offer),
    requireApproval: overview.requireApproval,
  };
}
