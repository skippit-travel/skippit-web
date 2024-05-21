import { transformImage } from 'utils/transform/transform-image';

export function transformUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    photo: transformImage(user.photo),
  };
}

export function transformUsers(users) {
  if (!users) return null;
  return users.map(user => transformUser(user));
}
