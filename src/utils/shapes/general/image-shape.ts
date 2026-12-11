import type * as Api from 'utils/shapes/api-types';

export type ImageUrls = Pick<Api.ImageResponse, 'original' | 'small' | 'medium' | 'large' | 'thumbnail'>;

export type ImageDef = Api.ImageResponse;
