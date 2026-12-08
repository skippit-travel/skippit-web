import { setNestedValue, type NestedRecord } from 'utils/object-utils';

export function transformErrors(errorObject: NestedRecord, product: string) {
  const result: NestedRecord = {};

  function transformRecursive(obj: NestedRecord, parentKeys: string[] = []) {
    for (const [key, value] of Object.entries(obj)) {
      const keys = key.split('.');

      const fullPath = [...parentKeys, ...keys].join('.');

      if (typeof value === 'object') {
        transformRecursive(value, parentKeys.concat([key]));
      } else {
        setNestedValue(result, parentKeys.concat(keys), `listing.${product}.${fullPath}.${value}`);
      }
    }
  }

  transformRecursive(errorObject);
  return result;
}

export function initializeTouched(errors: NestedRecord = {}) {
  const touched: NestedRecord = {};

  function initializeRecursive(errors: NestedRecord, pathKeys: string[] = []) {
    for (const [key, value] of Object.entries(errors)) {
      if (typeof value === 'object') {
        initializeRecursive(value, pathKeys.concat(key));
      } else {
        setNestedValue(touched, pathKeys.concat(key), true);
      }
    }
  }

  initializeRecursive(errors);
  return touched;
}
