export function transformLicence(licence) {
  return {
    id: licence.id,
    code: licence.code,
    description: licence.description,
  };
}

export function transformLicences(licences = []) {
  return licences.map(licence => transformLicence(licence));
}
