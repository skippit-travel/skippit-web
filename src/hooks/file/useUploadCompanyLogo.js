import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { getFormData } from 'utils/media-utils';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';

export default function useUploadCompanyLogo() {

  const onUpload = (companyId, crewId, setFieldValue) => async acceptedFiles => {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const formData = await getFormData(acceptedFiles[0], { crewId: !companyId && crewId });

    const res = await trackLoading(api.post(paths.companyLogo(companyId), formData, config));
    if (companyId) { // if companyId IS NOT null the response is the uploaded logo
      setFieldValue('company.logo', res.data);
    }
    else { // if companyId IS null the response is the new company with the uploaded logo
      setFieldValue('company.id', res.data.id);
      setFieldValue('company.logo', res.data.logo);
    }
  };

  const onDelete = (companyId, setFieldValue) => async () => {
    await api.del(paths.companyLogo(companyId));
    setFieldValue('company', CompanyInitialValues);
  };

  return {
    onUpload,
    onDelete,
  };
}