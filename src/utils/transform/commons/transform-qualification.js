export function transformQualification(qualification) {
  return {
    id: qualification.id,
    title: qualification.title,
  };
}

export function transformQualificationAssoc(assoc) {
  const transformation = {
    id: assoc.id,
    other: assoc.other,
  };

  if (assoc.qualification) {
    transformation.qualification = transformQualification(assoc.qualification);
  }

  return transformation;
}

export function transformQualificationAssocs(assocs = []) {
  return assocs.map(assoc => transformQualificationAssoc(assoc));
}
