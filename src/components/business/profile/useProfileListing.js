import { useCallback, useEffect, useState } from 'react';
import { ajaxService, Backend } from 'actions';
import transformProfileListing from 'utils/transform/transform-profile-listing';

const InitialCommons = {
  languages: [],
  areaGroups: [],
  licences: [],
};

const InitialValues = {
  // Basics
  firstName: '',
  lastName: '',
  bio: '',
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  birthday: null,
  cv: [],
  profilePhotos: [],
  // Details
  types: [],
  languages: [],
  areaGroups: [],
  // Licence
  licences: [],
  licencePhotos: [],
  legal: {
    companyName: '',
    activity: '',
    taxpayerId: '',
    taxAuthority: '',
    address: '',
    // phone: '',
    iban: '',
  },
};

export default function useProfileListing(router) {
  const { step } = router.query;
  const [commons, setCommons] = useState(InitialCommons);
  const [profile, setProfile] = useState(InitialValues);

  //
  // Go to step
  //
  const goToStep = useCallback(toStep => {
    router.push(`/business/profile/listing/${toStep}`);
  }, [router]);

  //
  // On step submit
  //
  const onSubmit = useCallback(values => {
    const valuesFormatted = {
      ...values,
      qualifications: values.qualifications?.map(q => ({
        id: q.id,
        other: q.other,
        licenceType: q.licenceType,
        licence: q.licence ? { id: q.licence } : undefined,
      })),
      languages: values.languages?.map(id => ({ id })),
      areaGroups: values.areaGroups?.map(id => ({ id })),
      licences: values.licences?.map(id => ({ id })),
    };
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE, valuesFormatted)
      .then(() => {
        setProfile(state => ({ ...state, ...values }));
      });
  }, [step, goToStep]);

  //
  // Load on mount
  //
  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE)
      .then(res => setProfile(transformProfileListing(res.data)));
  }, []);

  return {
    step,
    commons,
    profile,
    goToStep,
    onSubmit,
  };
}
