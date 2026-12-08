import type { ImageUrls } from 'utils/shapes/general/image-shape';

type UserDef = {
  id: number,
  name?: string,
  photo?: ImageUrls
};

export default UserDef;
