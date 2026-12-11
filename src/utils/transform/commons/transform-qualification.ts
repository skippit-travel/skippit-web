import QualificationDef, { SkipperQualificationDef } from 'utils/shapes/commons/qualification-def';

function transformQualification(qualification: QualificationDef): QualificationDef {
  return {
    id: qualification.id,
    type: qualification.type,
    title: qualification.title,
  };
}

function transformQualificationAssoc(assoc: SkipperQualificationDef): SkipperQualificationDef {
  return {
    id: assoc.id,
    other: assoc.other,
    photo: assoc.photo,
    qualification: assoc.qualification && transformQualification(assoc.qualification),
  };
}

export function transformQualificationAssocs(assocs: SkipperQualificationDef[] = []): SkipperQualificationDef[] {
  return assocs.map(assoc => transformQualificationAssoc(assoc));
}
