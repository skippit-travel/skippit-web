import api from 'actions/api';

export default async function downloadFile(path: string, name: string) {
  const response = await api.get<Blob>(path, undefined, { responseType: 'blob' });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url));
  return response;
}
