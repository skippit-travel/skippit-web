import api, { isAxiosError } from 'actions/api';

export default async function downloadFile(path: string, name: string) {
  const response = await api.get<Blob>(path, undefined, { responseType: 'blob' }).catch(async (error: unknown) => {
    if (isAxiosError(error) && error.response?.data instanceof Blob) {
      const text = await error.response.data.text();
      try {
        error.response.data = JSON.parse(text);
      } catch {
        error.response.data = {};
      }
    }
    throw error;
  });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url));
  return response;
}
