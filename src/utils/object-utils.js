/**
 * Get the value of a nested property in an object.
 * If the property does not exist, return the defaultValue.
 *
 * @param {object} object - The object to get the property from.
 * @param {string} property - The nested property to get. Use dot notation for nested properties and square bracket notation for array indices.
 * @param {*} defaultValue - The value to return if the property does not exist.
 * @returns {*} - The value of the nested property or the defaultValue.
 */
export function getIn(object, property, defaultValue = undefined) {
  return property.split('.').reduce((a, b) => (a ? a[b.split('[')[0]] : undefined), object) || defaultValue;
}

/**
 * Sets a value on a nested object based on an array of keys.
 * If the specified keys do not exist, they will be created.
 *
 * @param {Object} obj - The target object on which to set the value.
 * @param {Array<string>} keys - An array of keys representing the path to the nested value.
 * @param {*} value - The value to set at the specified nested location.
 * @return {void}
 */
export function setNestedValue(obj, keys, value) {
  let currentObj = obj;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      currentObj[key] = value;
    } else {
      if (!currentObj[key]) {
        currentObj[key] = {};
      }
      currentObj = currentObj[key];
    }
  });
}
