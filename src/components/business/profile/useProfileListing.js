import { useRef, useState, useEffect, useCallback } from 'react';
import { ajaxService, Backend } from 'actions';
import { Permission, AuthUtils, refreshToken, useAuthenticated } from 'auth';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { QualificationType } from 'utils/vars/commons/QualificationType';
import transformProfileListing from 'utils/transform/transform-profile-listing';

const InitialCommons = {
  languages: [],
  areaGroups: [],
  licences: [],
  generics: [],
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
    qualifications: values.qualifications?.map(assoc => ({
      id: assoc.id,
      other: assoc.other,
      qualification: assoc.qualification ? { id: assoc.qualification } : undefined,
    })),
    languages: values.languages?.map(id => ({ id })),
    areaGroups: values.areaGroups?.map(id => ({ id })),
    tags: values.tags?.map(id => ({ id })),
  };
}

export default function useProfileListing(router, getIds = true) {
  const isMounted = useRef(true);
  const { step } = router.query;
  const [errors, setErrors] = useState(undefined);
  const [commons, setCommons] = useState(InitialCommons);
  const [profile, setProfile] = useState(InitialValues);
  const { authorities } = useAuthenticated();

  //
  // Draft save
  //
  const onDraftSave = useCallback((values, originStep) => {
    return ajaxService.put(Backend.BUSINESS_LISTING_PROFILE, transformValues(values))
      .then(() => {

        // If user does not have BUSINESS authority refresh the token
        if (!AuthUtils.checkPermissions(authorities, [Permission.BUSINESS])) {
          AuthUtils.refreshPromise = refreshToken(false)
            .finally(() => {
              AuthUtils.refreshPromise = null;
            });
        }

        if (isMounted.current) {
          setProfile(state => ({ ...state, ...values }));
        }
        if (originStep) router.push(originStep);
      });
  }, [router, authorities]);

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
        router.push(ROUTES.MY_DASHBOARD);
      })
      .catch(err => {
        if (err.response.status === HttpResponseCode.NOT_ACCEPTABLE) {
          setErrors(err.response.data?.validationErrors);
        }
      });
  }, [router]);

  //
  // Load on mount
  //
  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons({
        ...res.data,
        licences: res.data.qualifications.filter(q => q.type === QualificationType.LICENCE),
        generics: res.data.qualifications.filter(q => q.type === QualificationType.GENERIC),
      }));
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE)
      .then(res => setProfile(transformProfileListing(res.data, getIds)));
    return () => {
      isMounted.current = false;
    };
  }, [getIds]);

  return {
    step,
    errors,
    commons,
    profile,
    onSaveExit,
    onDraftSave,
    onSubmit,
  };
}
