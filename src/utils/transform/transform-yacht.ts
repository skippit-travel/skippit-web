import type { Translate } from 'i18n/use-i18n';
import { groupBy, mapValues, omit } from 'lodash';
import { YachtDef, YachtResultDef, YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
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

export function transformYachtResult(result: YachtResultDef): YachtResultDef {
  return { ...result, offer: transformOffer(result.offer), stay: result.stay && { ...result.stay, offer: transformOffer(result.stay.offer) } };
}

export function transformYacht(yacht: YachtDef, t: Translate): YachtDef {
  // TODO: check if we can fetch the equipment grouped in categories from backend
  const grouped = mapValues(groupBy(yacht.equipment, 'equipmentCategory.name'), clist => clist.map(eq => omit(eq, 'equipmentCategory')));

  const equipmentCategories = Object.keys(grouped).map(name => ({ name: name !== 'undefined' ? name : t('OTHER'), equipment: grouped[name] }));

  return {
    ...omit(yacht, 'equipment'),
    equipmentCategories,
  };
}
