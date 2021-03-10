export function transformLicence(licence) {
  return {
    id: licence.id,
    code: licence.code,
    descr: licence.descr,
  };
}

export function transformLicences(licences = []) {
  return licences.map(licence => transformLicence(licence));
}
