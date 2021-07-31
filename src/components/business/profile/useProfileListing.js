import { useRef, useState, useEffect, useCallback } from 'react';
import { ajaxService, Backend } from 'actions';
import ROUTES from 'utils/vars/routes';
import transformProfileListing from 'utils/transform/transform-profile-listing';

const InitialCommons = {
  languages: [],
  areaGroups: [],
  licences: [],
  tags: [],
};

const InitialValues = {
  id: undefined,

  // Licence
  licenceTypes: [],
  qualifications: [],

  // Basics
  bio: '',
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  birthday: null,

  // Details
  types: [],
  languages: [],
  areaGroups: [],
  tags: [],

  // Files
  licencePhotos: [],
  galleryPhotos: [],
};

function transformValues(values) {
  return {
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
    tags: values.tags?.map(id => ({ id })),
  };
}

export default function useProfileListing(router, getIds = true) {
  const isMounted = useRef(true);
  const { step } = router.query;
  const [commons, setCommons] = useState(InitialCommons);
  const [profile, setProfile] = useState(InitialValues);

  //
  // Draft save
  //
  const onDraftSave = useCallback((values, originStep) => {
    return ajaxService.put(Backend.BUSINESS_LISTING_PROFILE, transformValues(values))
      .then(() => {
        if (isMounted.current) {
          setProfile(state => ({ ...state, ...values }));
        }
        if (originStep) router.push(originStep);
      });
  }, [router]);

  //
  // Save & Exit
  //
  const onSaveExit = useCallback(values => {
    return onDraftSave(values)
      .then(() => router.push(ROUTES.MY_DASHBOARD));
  }, [onDraftSave, router]);

  //
  // On step submit
  //
  const onSubmit = useCallback(values => {
    return ajaxService.post(Backend.BUSINESS_LISTING_PROFILE, transformValues(values))
      .then(() => {
        if (isMounted.current) {
          setProfile(state => ({ ...state, ...values }));
        }
        router.push(ROUTES.BUSINESS_LISTINGS);
      });
  }, [step, router]);

  //
  // Load on mount
  //
  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE)
      .then(res => setProfile(transformProfileListing(res.data, getIds)));
    return () => {
      isMounted.current = false;
    };
  }, []);

  return {
    step,
    commons,
    profile,
    onSaveExit,
    onDraftSave,
    onSubmit,
  };
}
