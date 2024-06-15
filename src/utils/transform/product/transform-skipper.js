import { transformImage } from 'utils/transform/transform-image';

export function transformSkipper(skipper) {
  return {
    ...skipper,
    userPhoto: transformImage(skipper.userPhoto),
  };
}
