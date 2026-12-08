import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { getFormData } from 'utils/media-utils';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import type { ImageDef } from 'utils/shapes/general/image-shape';

type CompanyId = number | string | undefined | null;
type SetFieldValue = (field: string, value: unknown) => unknown;

export default function useUploadCompanyLogo() {

  const onUpload = (companyId: CompanyId, crewId: number | null, setFieldValue: SetFieldValue) => async (acceptedFiles: File[]) => {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const formData = await getFormData(acceptedFiles[0], { crewId: !companyId && crewId });

    if (companyId) {
      const res = await trackLoading(api.post<ImageDef>(paths.companyLogo(companyId), formData, config));
      setFieldValue('company.logo', res.data);
    }
    else {
      const res = await trackLoading(api.post<{ id: number; logo: ImageDef }>(paths.companyLogo(), formData, config));
      setFieldValue('company.id', res.data.id);
      setFieldValue('company.logo', res.data.logo);
    }
  };

  const onDelete = (companyId: CompanyId, setFieldValue: SetFieldValue) => async () => {
    await api.del(paths.companyLogo(companyId ?? undefined));
    setFieldValue('company', CompanyInitialValues);
  };

  return {
    onUpload,
    onDelete,
  };
}
