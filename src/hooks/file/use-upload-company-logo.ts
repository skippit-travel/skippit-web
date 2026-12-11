import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import { getFormData } from 'utils/media-utils';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import type { ImageDef } from 'utils/shapes/general/image-shape';
import type * as Api from 'utils/shapes/api-types';

type CompanyId = number | string | undefined | null;
type SetFieldValue = (field: string, value: unknown) => unknown;

export default function useUploadCompanyLogo() {
  const { notifyError } = useNotification();

  const onUpload = (companyId: CompanyId, crewId: number | null, setFieldValue: SetFieldValue) => async (acceptedFiles: File[]) => {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const formData = await getFormData(acceptedFiles[0], { crewId: !companyId && crewId });

    try {
      if (companyId) {
        const res = await trackLoading(api.post<ImageDef>(paths.companyLogo(companyId), formData, config));
        setFieldValue('company.logo', res.data);
      }
      else {
        const res = await trackLoading(api.post<Api.CompanyDetailsResponse>(paths.companyLogo(), formData, config));
        setFieldValue('company.id', res.data.id);
        setFieldValue('company.logo', res.data.logo);
      }
    } catch {
      notifyError('upload.failed');
    }
  };

  const onDelete = (companyId: CompanyId, setFieldValue: SetFieldValue) => async () => {
    try {
      await api.del(paths.companyLogo(companyId ?? undefined));
    } catch {
      notifyError('upload.delete.failed');
      return;
    }
    setFieldValue('company', CompanyInitialValues);
  };

  return {
    onUpload,
    onDelete,
  };
}
