import { truncate } from 'lodash';

export const toMetaDescription = (text = '') => truncate(text.replace(/\s+/g, ' ').trim(), { length: 160, separator: ' ', omission: '…' });
