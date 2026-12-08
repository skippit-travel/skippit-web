import type UserDef from 'utils/shapes/commons/user-def';
import { transformUser } from 'utils/transform/transform-user';

export function transformSkipper<T extends { user: UserDef }>(skipper: T) {
  return {
    ...skipper,
    user: transformUser(skipper.user),
  };
}
