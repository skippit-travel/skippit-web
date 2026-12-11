import UserDef from 'utils/shapes/commons/user-def';
import { getUserPlaceholderImage } from 'utils/media-utils';

export function transformUser(user: UserDef, showImagePlaceholder?: boolean): UserDef;
export function transformUser(user: Partial<UserDef>, showImagePlaceholder?: boolean): Partial<UserDef>;
export function transformUser(user: Partial<UserDef>, showImagePlaceholder: boolean = true): Partial<UserDef> {
  const imagePlaceholder = showImagePlaceholder ? getUserPlaceholderImage() : undefined;
  return {
    id: user.id,
    name: user.name,
    photo: user.photo ?? imagePlaceholder,
  };
}
