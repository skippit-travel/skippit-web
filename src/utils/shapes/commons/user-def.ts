import type * as Api from 'utils/shapes/api-types';
import type { ImageUrls } from 'utils/shapes/general/image-shape';

type UserDef = Pick<Api.UserTeaserResponse, 'id'> & { name?: string; photo?: ImageUrls };

export default UserDef;
