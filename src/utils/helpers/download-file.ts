import api from 'actions/api';

export default async function downloadFile(path: string, name: string) {
  const { data } = await api.get<Blob>(path, undefined, { responseType: 'blob' });
  const url = URL.createObjectURL(data);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}
