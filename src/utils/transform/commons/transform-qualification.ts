import QualificationDef, { SkipperQualificationDef } from 'utils/shapes/commons/QualificationDef';

export function transformQualification(qualification: any): QualificationDef {
  return {
    id: qualification.id,
    type: qualification.type,
    title: qualification.title,
  };
}

export function transformQualificationAssoc(assoc: any): SkipperQualificationDef {
  const transformation: SkipperQualificationDef = {
    id: assoc.id,
    other: assoc.other,
    photo: assoc.photo,
    qualification: transformQualification(assoc.qualification),
  };

  if (assoc.qualification) {
    transformation.qualification = transformQualification(assoc.qualification);
  }

  return transformation;
}

export function transformQualificationAssocs(assocs = []): SkipperQualificationDef[] {
  return assocs.map(assoc => transformQualificationAssoc(assoc));
}
