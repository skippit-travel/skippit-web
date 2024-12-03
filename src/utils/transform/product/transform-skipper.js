import { transformUser } from 'utils/transform/transform-user';

export function transformSkipper(skipper) {
  return {
    ...skipper,
    user: transformUser(skipper?.user),
  };
}
