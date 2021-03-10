import { transformLicence } from 'utils/transform/commons/transform-licence';

export function transformQualification(qualification) {
  const transformation = {
    id: qualification.id,
    other: qualification.other,
  };

  if (qualification.licence) {
    transformation.licence = transformLicence(qualification.licence);
  }

  return transformation;
}

export function transformQualifications(qualifications = []) {
  return qualifications.map(qualification => transformQualification(qualification));
}
