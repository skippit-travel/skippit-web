import UserDef from 'utils/shapes/commons/UserDef';
import { getUserPlaceholderImage } from 'utils/media-utils';

export function transformUser(user: any, showImagePlaceholder: boolean = true): UserDef {
  const imagePlaceholder = showImagePlaceholder ? getUserPlaceholderImage() : undefined;
  return {
    id: user.id,
    name: user.name,
    photo: user.photo ?? imagePlaceholder,
  };
}

export function transformUsers(users: any[]): UserDef[] | null {
  if (!users) return null;
  return users.map(user => transformUser(user));
}
