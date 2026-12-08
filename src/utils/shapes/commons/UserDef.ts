import type { ImageUrls } from 'utils/shapes/general/ImageShape';

type UserDef = {
  id: number,
  name?: string,
  photo?: ImageUrls
};

export default UserDef;
