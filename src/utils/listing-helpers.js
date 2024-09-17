import { setNestedValue } from 'utils/object-utils';

/**
 * Transforms a given error object into a structured format based on the product key.
 *
 * @param {Object} errorObject - The error object containing key-value pairs to be transformed.
 * @param {string} product - The product identifier to be included in the transformed keys.
 * @return {Object} The transformed error object with updated key paths based on the product.
 */
export function transformErrors(errorObject, product) {
  const result = {};

  function transformRecursive(obj, parentKeys = []) {
    for (let [key, value] of Object.entries(obj)) {
      // Split key by dots to handle nested keys
      const keys = key.split('.');

      // Construct the full path
      const fullPath = [...parentKeys, ...keys].join('.');

      if (typeof value === 'object' && value !== null) {
        const nestedObj = {};
        // Add nested structure to the result object
        // setNestedValue(result, parentKeys.concat([key]), nestedObj);
        // Recurse into the nested object
        transformRecursive(value, parentKeys.concat([key]));
      } else {
        // Set the final transformed value
        setNestedValue(result, parentKeys.concat(keys), `listing.${product}.${fullPath}.${value}`);
      }
    }
  }

  transformRecursive(errorObject);
  return result;
}

/**
 * Initializes a touched object based on the structure of the errors object.
 *
 * @param {Object} [errors={}] - The errors object, where keys represent the field paths
 *                               and values indicate presence of an error.
 * @return {Object} - A touched object with the same structure as the errors object,
 *                    but with all leaf values set to true.
 */
export function initializeTouched(errors = {}) {
  const touched = {};

  function initializeRecursive(errors = {}, pathKeys = []) {
    for (const key in errors) {
      if (typeof errors[key] === 'object' && errors[key] !== null) {
        // setNestedValue(touched, pathKeys.concat(key), error);
        initializeRecursive(errors[key], pathKeys.concat(key));
      } else {
        setNestedValue(touched, pathKeys.concat(key), true);
      }
    }
  }

  initializeRecursive(errors);
  return touched;
}
