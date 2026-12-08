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
