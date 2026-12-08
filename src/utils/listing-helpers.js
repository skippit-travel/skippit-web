import { setNestedValue } from 'utils/object-utils';

export function transformErrors(errorObject, product) {
  const result = {};

  function transformRecursive(obj, parentKeys = []) {
    for (let [key, value] of Object.entries(obj)) {
      const keys = key.split('.');

      const fullPath = [...parentKeys, ...keys].join('.');

      if (typeof value === 'object' && value !== null) {
        transformRecursive(value, parentKeys.concat([key]));
      } else {
        setNestedValue(result, parentKeys.concat(keys), `listing.${product}.${fullPath}.${value}`);
      }
    }
  }

  transformRecursive(errorObject);
  return result;
}

export function initializeTouched(errors = {}) {
  const touched = {};

  function initializeRecursive(errors = {}, pathKeys = []) {
    for (const key in errors) {
      if (typeof errors[key] === 'object' && errors[key] !== null) {
        initializeRecursive(errors[key], pathKeys.concat(key));
      } else {
        setNestedValue(touched, pathKeys.concat(key), true);
      }
    }
  }

  initializeRecursive(errors);
  return touched;
}
