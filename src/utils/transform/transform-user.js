import { getUserPlaceholderImage } from 'utils/media-utils';
import { transformImage } from 'utils/transform/transform-image';

export function transformUser(user, showImagePlaceholder = true) {
  if (!user) return null;
  const imagePlaceholder = showImagePlaceholder ? getUserPlaceholderImage() : undefined;
  return {
    id: user.id,
    name: user.name,
    photo: transformImage(user.photo, 'Profile') ?? imagePlaceholder,
  };
}

export function transformUsers(users) {
  if (!users) return null;
  return users.map(user => transformUser(user));
}
