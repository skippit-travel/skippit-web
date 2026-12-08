import type { AxiosRequestConfig } from 'axios';
import backendClient from 'actions/backend-client';

export { isAxiosError } from 'axios';

type QueryValue = string | number | boolean | null | undefined;
export type Query = Record<string, QueryValue | QueryValue[]>;
export type ApiKey = string | readonly [string, Query];

export type Page<T> = {
  content: T[];
  page: { size: number; number: number; totalElements: number; totalPages: number };
};

const api = {
  get: <T>(path: string, query?: Query, config?: AxiosRequestConfig) => backendClient.get<T>(path, { ...config, params: query }),
  post: <T>(path: string, data?: unknown, config?: AxiosRequestConfig) => backendClient.post<T>(path, data, config),
  put: <T>(path: string, data?: unknown, config?: AxiosRequestConfig) => backendClient.put<T>(path, data, config),
  del: <T>(path: string, query?: Query, config?: AxiosRequestConfig) => backendClient.delete<T>(path, { ...config, params: query }),
};

export default api;

export async function fetcher<T>(key: ApiKey): Promise<T> {
  const [path, query] = typeof key === 'string' ? [key] : key;
  const res = await api.get<T>(path, query);
  return res.data;
}
