import { transformBase } from 'utils/transform/commons/transform-base';

export function transformYacht(teaser) {
  return {
    id: teaser.id,
    name: teaser.name,
    image: teaser.image,
    base: transformBase(teaser.base),
    insertedAt: teaser.insertedAt,
  };
}