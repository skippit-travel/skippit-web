import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import useUpload from 'hooks/file/use-upload';
import { useNotification } from 'components/general/notification';
import useSWR from 'swr';
import api, { isAxiosError } from 'actions/api';
import type { NestedRecord } from 'utils/object-utils';
import type { SkipperQualificationDef } from 'utils/shapes/commons/qualification-def';
import type { ApiCommons } from 'utils/transform/commons/transform-commons';
import type { NewQualification } from 'components/business/profile/qualifications/add-qualification-modal';
import { paths } from 'actions/paths';
import { transformErrors } from 'utils/listing-helpers';
import Status from 'utils/vars/commons/status';
import { UploadType } from 'utils/vars/commons/file-vars';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { extractExif, getFormData } from 'utils/media-utils';
import InitialCommonsValues from 'utils/helpers/commons-helpers';
import { useState } from 'react';
import transformCommons from 'utils/transform/commons/transform-commons';
import {
  CrewInitialValues,
  getSkipperListingLastStep,
  transformValues,
  validateIdentityCard,
  type CrewFormValues,
  type IdentityCardValues,
} from 'utils/helpers/listing/crew-helpers';
import transformCrewListing, {
  transformCrewListingCompanies,
  transformQualification,
  type ApiCrewListing,
} from 'utils/transform/transform-crew-listing';
import type * as Api from 'utils/shapes/api-types';

type Listing = { values: ApiCrewListing; errors?: NestedRecord };
type SetFieldValue = (field: string, value: unknown) => unknown;

export default function useCrewListing(id: number | undefined) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [submitErrors, setErrors] = useState<NestedRecord>();
  const { data: commonsData } = useSWR<ApiCommons>([paths.commons, { locale }]);
  const { data: companiesData } = useSWR<Api.CompanyDetailsResponse[]>(paths.companies, { revalidateOnFocus: true });
  const { data: listing, mutate } = useSWR<Listing>(id ? [paths.businessSkipper(id), { locale }] : null);
  const commons = commonsData ? transformCommons(commonsData, t) : InitialCommonsValues;
  const companies = companiesData ? transformCrewListingCompanies(companiesData, t) : [];
  const crew = listing?.values ? transformCrewListing(listing.values) : CrewInitialValues;
  const errors = submitErrors ?? (listing?.errors ? transformErrors(listing.errors, 'crew') : undefined);
  const { onUpload, onDelete } = useUpload();
  const [isIdentityCardModalOpen, setIsIdentityCardModalOpen] = useState(false);
  const [identityCardErrors, setIdentityCardErrors] = useState<Record<string, string>>({});
  const { notifyError } = useNotification();

  const onUploadUserPhoto = (setFieldValue: SetFieldValue) => (acceptedFiles: File[]) => {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
      onUploaded: image => setFieldValue('userPhoto', image),
    });
  };

  const onDeleteUserPhoto = (photoId: number | undefined, setFieldValue: SetFieldValue) => () => {
    if (!photoId) return;
    onDelete(photoId, () => setFieldValue('userPhoto', undefined));
  };

  const onAddQualification = (setFieldValue: SetFieldValue) => async (values: NewQualification) => {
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

    const res = await api.post<SkipperQualificationDef[]>(paths.businessSkipperQualifications(id), formData, config);
    setFieldValue('qualifications', res.data.map(transformQualification));
  };

  const draftSave = (values: CrewFormValues) => {
    if (!id) return;
    return api.put<Listing>(paths.businessSkipper(id), transformValues(values), { params: { locale } }).then(res => {
      mutate({ values: { ...listing?.values, ...res.data.values }, errors: res.data.errors }, { revalidate: false });
      setErrors(transformErrors(res.data.errors ?? {}, 'crew'));
    });
  };

  const submit = async (values: CrewFormValues) => {
    if (!id) return;
    const res = await api.put<Listing>(paths.businessSkipper(id), transformValues(values), { params: { locale } });
    if (!Object.keys(res.data.errors ?? {}).length) setIsIdentityCardModalOpen(true);
    else setErrors(transformErrors(res.data.errors ?? {}, 'crew'));
  };

  const closeIdentityCardModal = () => setIsIdentityCardModalOpen(false);

  const updateIdentityCardErrors = (errors: Record<string, string>) => {
    setIdentityCardErrors(state => ({ ...state, ...errors }));
  };

  const onUploadIdentityCard = async (values: IdentityCardValues) => {
    const _identityCardErrors = validateIdentityCard(values);
    if (Object.keys(_identityCardErrors).length) {
      setIdentityCardErrors(_identityCardErrors);
      return;
    }
    if (!id || !values.front || !values.back) return;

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

    return api
      .post(paths.businessSkipper(id), formData, config)
      .then(() => {
        mutate(listing && { ...listing, values: { ...listing.values, status: Status.PENDING, rejectionReason: undefined } });
        return router.push(getSkipperListingLastStep(id).next ?? '');
      })
      .catch(err => {
        if (isAxiosError<NestedRecord>(err) && err.response?.status === HttpResponseCode.NOT_ACCEPTABLE) {
          setErrors(transformErrors(err.response.data, 'crew'));
        } else {
          notifyError('upload.failed');
        }
      });
  };

  return {
    errors,
    commons,
    companies,
    crew,
    listingValues: listing?.values,
    mutate,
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
