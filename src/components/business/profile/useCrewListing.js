import { useRef, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { ajaxService, Backend } from 'actions';
import useI18n from 'i18n/useI18n';
import useUpload from 'hooks/file/useUpload';
import ROUTES from 'utils/vars/routes';
import CrewStep from 'utils/vars/product/crew/CrewStep';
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
  step: CrewStep.STEP_1,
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

export default function useCrewListing(getIds = true) {
  const { t } = useI18n();
  const router = useRouter();
  const isMounted = useRef(true);
  const [errors, setErrors] = useState(undefined);
  const [commons, setCommons] = useState(InitialCommons);
  const [crew, setCrew] = useState(InitialValues);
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
    onDelete(crew?.userPhoto?.id)
      .then(() => setFieldValue("userPhoto", undefined));
  }, [crew?.userPhoto?.id, onDelete]);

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

    const res = await ajaxService.post(Backend.BUSINESS_LISTING_CREW_QUALIFICATIONS, formData, config);
    setFieldValue('qualifications', res.data.map(qualification => transformQualification(qualification)));
  }, []);

  //
  // Draft save
  //
  const draftSave = useCallback((values, navigation = null) => {
    return ajaxService.put(Backend.BUSINESS_LISTING_CREW, transformValues(values))
      .then(res => {
        if (isMounted.current) {
          setCrew(state => ({ ...state, ...values }));
          // setErrors(translateErrors(res.data.errors, t));
          setErrors(res.data.errors);
        }
      });
  }, []);

  //
  // On step submit
  //
  const submit = useCallback(values => {
    return ajaxService.post(Backend.BUSINESS_LISTING_CREW, transformValues(values))
      .then(() => {
        if (isMounted.current) {
          setCrew(state => ({ ...state, ...values }));
        }
        router.push(ROUTES.LISTINGS);
      })
      .catch(err => {
        if (err.response.status === HttpResponseCode.NOT_ACCEPTABLE) {
          setErrors(err.response.data);
        }
      });
  }, [router]);

  //
  // Load on mount
  //
  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(transformCommons(res.data, t)));
    ajaxService.get(Backend.BUSINESS_LISTING_CREW)
      .then(res => {
        res.data.values && setCrew(transformProfileListing(res.data.values, getIds, t));
        res.data.errors && setErrors(res.data.errors);
      });
    return () => {
      isMounted.current = false;
    };
  }, [getIds, t]);

  return {
    errors,
    commons,
    crew,
    onUploadUserPhoto,
    onDeleteUserPhoto,
    onAddQualification,
    draftSave,
    submit,
  };
}
