import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import { transformErrors } from 'utils/listing-helpers';
import { UploadType } from 'utils/vars/commons/file-vars';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { extractExif, getFormData } from 'utils/media-utils';
import { transformImage } from 'utils/transform/transform-image';
import InitialCommonsValues from 'utils/helpers/commons-helpers';
import { useRef, useState, useEffect, useCallback } from 'react';
import transformCommons from 'utils/transform/commons/transform-commons';
import { CrewInitialValues, transformValues, validateIdentityCard } from 'utils/helpers/listing/crew-helpers';
import transformCrewListing, { transformCrewListingCompanies, transformQualification } from 'utils/transform/transform-crew-listing';

function transformListingErrors(errors, product) {
  const errorsTransformed = {};
  for (const step in errors) {
    errorsTransformed[step] = {};
    for (const key in errors[step]) {
      errorsTransformed[step][key] = `listing.${product}.${step}.${key}.${errors[step][key]}`;
    }
  }
  return errorsTransformed;
}

export default function useCrewListing(id, getIds = true) {
  const { t } = useI18n();
  const router = useRouter();
  const isMounted = useRef(true);
  const [errors, setErrors] = useState(undefined);
  const [commons, setCommons] = useState(InitialCommonsValues);
  const [companies, setCompanies] = useState([]);
  const [crew, setCrew] = useState(CrewInitialValues);
  const { onUpload, onDelete } = useUpload();
  const [isIdentityCardModalOpen, setIsIdentityCardModalOpen] = useState(false);
  const [identityCardErrors, setIdentityCardErrors] = useState({});

  //
  // User Photo
  //
  const onUploadUserPhoto = useCallback(
    setFieldValue => acceptedFiles => {
      onUpload({
        uploadType: UploadType.USER,
        files: acceptedFiles,
      }).forEach(p => p.then(res => setFieldValue('userPhoto', transformImage(res.data))));
    },
    [onUpload]
  );

  const onDeleteUserPhoto = useCallback(
    setFieldValue => () => {
      if (!crew?.userPhoto?.id) return;
      onDelete(crew?.userPhoto?.id).then(() => setFieldValue('userPhoto', undefined));
    },
    [crew?.userPhoto?.id, onDelete]
  );

  //
  // Add Qualification
  //
  const onAddQualification = useCallback(
    setFieldValue => async values => {
      if (!id) return;

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const formData = await getFormData(values.file, {
        qualification: values.qualification,
        other: values.other,
      });

      const res = await ajaxService.post(Backend.BUSINESS_LISTINGS_SKIPPERS_QUALIFICATIONS(id), formData, config);
      setFieldValue(
        'qualifications',
        res.data.map(qualification => transformQualification(qualification))
      );
    },
    [id]
  );

  //
  // Draft save
  //
  const draftSave = useCallback(
    values => {
      if (!id) return;
      return ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id), transformValues(values)).then(res => {
        if (isMounted.current) {
          const newValues = transformCrewListing(res.data.values, t, getIds);
          res.data.values && setCrew(state => ({ ...state, ...newValues }));
          setErrors(transformErrors(res.data.errors, 'crew'));
        }
      });
    },
    [id, getIds, t]
  );

  //
  // On step submit
  //
  const submit = useCallback(
    async values => {
      if (!id) return;
      try {
        const res = await ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id), transformValues(values));
        if (isMounted.current) {
          if (!Object.keys(res.data.errors ?? {}).length) setIsIdentityCardModalOpen(true);
          else setErrors(transformErrors(res.data.errors, 'crew'));
        }
      } catch (e) {}
    },
    [id]
  );

  //
  // On close ID modal
  //
  const closeIdentityCardModal = useCallback(() => setIsIdentityCardModalOpen(false), []);

  //
  // Update identity card errors
  //
  const updateIdentityCardErrors = useCallback(errors => {
    setIdentityCardErrors(state => ({ ...state, ...errors }));
  }, []);

  //
  // On upload identity card images
  //
  const onUploadIdentityCard = useCallback(
    async values => {
      if (!id) return;

      const _identityCardErrors = validateIdentityCard(values);
      if (Object.keys(_identityCardErrors).length) {
        setIdentityCardErrors(_identityCardErrors);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const exifFront = await extractExif(values.front);
      const exifBack = await extractExif(values.back);

      const formData = new FormData();
      formData.append('frontFile', values.front);
      formData.append('frontMeta', JSON.stringify({ orientation: exifFront.orientation }));
      formData.append('backFile', values.back);
      formData.append('backMeta', JSON.stringify({ orientation: exifBack.orientation }));

      return ajaxService
        .post(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id), formData, config)
        .then(() => router.push(ROUTES.BUSINESS_LISTINGS))
        .catch(err => {
          if (err.response?.status === HttpResponseCode.NOT_ACCEPTABLE) {
            setErrors(transformErrors(err.response.data, 'crew'));
          }
        });
    },
    [id, router]
  );

  //
  // Load on mount
  //
  useEffect(() => {
    ajaxService.get(Backend.COMMONS).then(res => setCommons(transformCommons(res.data, t)));
    ajaxService.get(Backend.COMPANIES).then(res => setCompanies(transformCrewListingCompanies(res.data)));
    if (id) {
      ajaxService.get(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id)).then(res => {
        res.data.values && setCrew(transformCrewListing(res.data.values, t, getIds));
        res.data.errors && setErrors(transformErrors(res.data.errors, 'crew'));
      });
    }
    return () => {
      isMounted.current = false;
    };
  }, [id, getIds, t]);

  return {
    errors,
    commons,
    companies,
    crew,
    onUploadUserPhoto,
    onDeleteUserPhoto,
    onAddQualification,
    draftSave,
    submit,
    identityCard: {
      isIdentityCardModalOpen,
      identityCardErrors,
      updateIdentityCardErrors,
      closeIdentityCardModal,
      onUploadIdentityCard,
    },
  };
}
