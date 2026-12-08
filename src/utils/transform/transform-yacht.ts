import { groupBy, mapValues, omit } from 'lodash';
import { YachtDef, YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import transformOffer from 'utils/transform/booking/transform-offer';

export function transformYachtTeaser(teaser: YachtTeaserDef): YachtTeaserDef {
  return {
    id: teaser.id,
    type: teaser.type,
    name: teaser.name,
    image: teaser.image,
    insertedAt: teaser.insertedAt,
    offer: transformOffer(teaser.offer),
  };
}

export function transformYacht(yacht: YachtDef): YachtDef {
  // TODO: check if we can fetch the equipment grouped in categories from backend
  const grouped = mapValues(groupBy(yacht.equipment, 'equipmentCategory.name'), clist => clist.map(eq => omit(eq, 'equipmentCategory')));

  const equipmentCategories = Object.keys(grouped).map(name => ({ name: name !== 'undefined' ? name : 'Other', equipment: grouped[name] }));

  return {
    ...omit(yacht, 'equipment'),
    equipmentCategories,
  };
}
