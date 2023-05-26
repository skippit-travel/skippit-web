import { groupBy, mapValues, omit } from 'lodash';
import { transformBase } from 'utils/transform/commons/transform-base';

export function transformYachtTeaser(teaser) {
  return {
    id: teaser.id,
    name: teaser.name,
    image: teaser.image,
    base: transformBase(teaser.base),
    insertedAt: teaser.insertedAt,
  };
}

export function transformYacht(yacht) {

  const grouped = mapValues(
    groupBy(yacht.equipment, 'equipmentCategory.name'),
    clist => clist.map(eq => omit(eq, 'equipmentCategory'))
  );

  const equipmentCategories = Object.keys(grouped)
    .map(name => ({ name: name !== 'undefined' ? name : 'Other', equipment: grouped[name] }));

  console.log(equipmentCategories)

  return {
    ...omit(yacht, 'equipment'),
    equipmentCategories
  }
}