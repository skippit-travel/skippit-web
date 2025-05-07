import { groupBy, mapValues, omit } from 'lodash';
import { transformBase } from 'utils/transform/commons/transform-base';
import { YachtDef, YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import transformOffer from './booking/transform-offer';

export function transformYachtTeaser(teaser: any): YachtTeaserDef {
  return {
    id: teaser.id,
    type: teaser.type,
    name: teaser.name,
    image: teaser.image,
    // base: transformBase(teaser.base),
    insertedAt: teaser.insertedAt,
    offer: transformOffer(teaser.offer),
  };
}

export function transformYacht(yacht: YachtDef): YachtDef {
  // TODO: check if we can fetch the equipment grouped in categories from backend
  const grouped = mapValues(groupBy(yacht.equipment, 'equipmentCategory.name'), clist => clist.map(eq => omit(eq, 'equipmentCategory')));

  const equipmentCategories = Object.keys(grouped).map(name => ({ name: name !== 'undefined' ? name : 'Other', equipment: grouped[name] }));
  // End TODO

  return {
    ...omit(yacht, 'equipment'),
    equipmentCategories,
  };
}
