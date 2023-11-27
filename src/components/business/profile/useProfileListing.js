import { useRef, useState, useEffect, useCallback } from 'react';
import { ajaxService, Backend } from 'actions';
import { Permission, AuthUtils, refreshToken, useAuthenticated } from 'auth';
import useI18n from 'i18n/useI18n';
import useUpload from 'hooks/file/useUpload';
import ROUTES from 'utils/vars/routes';
import { UploadType } from 'utils/vars/commons/file-vars';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { transformImage } from 'utils/transform/transform-image';
import transformCommons from 'utils/transform/commons/transform-commons';
import { getFormData, getUserPlaceholderImage } from 'utils/media-utils';
import transformProfileListing, { transformQualification } from 'utils/transform/transform-profile-listing';

const InitialCommons = {
  languages: [],
  areaGroups: [],
  licences: [],
  generics: [],
  tags: [],
};

const InitialValues = {
  id: undefined,
  types: [],

  // Personal Details
  firstName: '',
  lastName: '',
  birthday: null,
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  languages: [],

  // Profile
  userPhoto: getUserPlaceholderImage(),
  bio: '',
  galleryPhotos: [],
  areaGroups: [],
  tags: [],

  // Licence
  licenceTypes: [],
  qualifications: [],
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
  const { t } = useI18n();
  const isMounted = useRef(true);
  const { step } = router.query;
  const [errors, setErrors] = useState(undefined);
  const [commons, setCommons] = useState(InitialCommons);
  const [profile, setProfile] = useState(InitialValues);
  const { authorities } = useAuthenticated();
  const { onUpload, onDelete } = useUpload();

  //
  // User Photo
  //
  const onUploadUserPhoto = useCallback(setFieldValue => acceptedFiles => {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setFieldValue("userPhoto", transformImage(res.data))));
  }, [onUpload]);

  const onDeleteUserPhoto = useCallback(setFieldValue => () => {
    onDelete(profile?.userPhoto?.id)
      .then(() => setFieldValue("userPhoto", undefined));
  }, [profile?.userPhoto?.id, onDelete]);

  //
  // Add Qualification
  //
  const onAddQualification = useCallback(setFieldValue => async values => {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const formData = await getFormData(values.file, {
      qualification: values.qualification,
      other: values.other
    });

    const res = await ajaxService.post(Backend.BUSINESS_LISTING_PROFILE_QUALIFICATIONS, formData, config);
    setFieldValue('qualifications', res.data.map(qualification => transformQualification(qualification)));
  }, []);

  //
  // Draft save
  //
  const onDraftSave = useCallback((values, originStep) => {
    return ajaxService.put(Backend.BUSINESS_LISTING_PROFILE, transformValues(values))
      .then(() => {

        // If user does not have BUSINESS authority refresh the token
        if (!AuthUtils.checkPermissions(authorities, [Permission.BUSINESS])) {
          refreshToken(false);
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
      .then(() => router.push(ROUTES.BUSINESS_LISTINGS));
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
      .then(res => setCommons(transformCommons(res.data, t)));
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE)
      .then(res => setProfile(transformProfileListing(res.data, getIds, t)));
    return () => {
      isMounted.current = false;
    };
  }, [getIds, t]);

  return {
    step,
    errors,
    commons,
    profile,
    onUploadUserPhoto,
    onDeleteUserPhoto,
    onAddQualification,
    onSaveExit,
    onDraftSave,
    onSubmit,
  };
}
