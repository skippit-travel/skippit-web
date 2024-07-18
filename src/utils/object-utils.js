/**
 * Get the value of a nested property in an object.
 * If the property does not exist, return the defaultValue.
 *
 * @param {string} property - The nested property to get. Use dot notation for nested properties and square bracket notation for array indices.
 * @param {object} object - The object to get the property from.
 * @param {*} defaultValue - The value to return if the property does not exist.
 * @returns {*} - The value of the nested property or the defaultValue.
 */
export function getIn(property, object, defaultValue = undefined) {
  return property.split('.').reduce((a, b) => (a ? a[b.split('[')[0]] : undefined), object) || defaultValue;
}
