export type NestedRecord = { [key: string]: string | boolean | NestedRecord };

export function setNestedValue(obj: NestedRecord, keys: string[], value: string | boolean) {
  let currentObj = obj;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      currentObj[key] = value;
      return;
    }
    const existing = currentObj[key];
    const next = typeof existing === 'object' ? existing : {};
    currentObj[key] = next;
    currentObj = next;
  });
}
