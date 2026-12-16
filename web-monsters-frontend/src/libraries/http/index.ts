import { AxiosHeaders } from 'axios';

import AxiosInstance, { HandleAxiosError } from './axios-config.utils';

interface IGetParams {
  url: string;
  headers?: AxiosHeaders;
}

interface IPostParams {
  url: string;
  headers?: AxiosHeaders;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any;
}

interface IFormDataParams {
  url: string;
  body: FormData;
  method: 'POST' | 'PUT';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface IResponseServer<T = any> {
  statusCode: number;
  data: T;
  message: string;
}

export class Http {
  static instance = new Http();
  private axios = AxiosInstance;

  async formData<T>({
    url,
    body,
    method,
  }: IFormDataParams): Promise<IResponseServer<T>> {
    try {
      const res = await this.axios(url, {
        headers: { 'Content-Type': 'multipart/form-data' },
        data: body,
        method,
      });
      console.debug(`[FORM-DATA] Response from ${url}`, res);
      return res.data;
    } catch (error) {
      console.error('http-form-data method post err', error);
      return HandleAxiosError(error);
    }
  }

  async get<T>({ url }: IGetParams): Promise<IResponseServer<T>> {
    try {
      const res = await this.axios.get(url);
      return res.data;
    } catch (error) {
      console.error('http method get err', error);
      return HandleAxiosError(error);
    }
  }

  async post<T>({
    url,
    body = {},
    headers,
  }: IPostParams): Promise<IResponseServer<T>> {
    try {
      const res = await this.axios.post(url, body, { headers: { ...headers } });
      console.debug(`[POST] Response from ${url}`, res);
      return res.data;
    } catch (error) {
      console.error('http method post err', error);
      return HandleAxiosError(error);
    }
  }

  async put<T>({
    url,
    body = {},
  }: Omit<IPostParams, 'headers'>): Promise<IResponseServer<T>> {
    try {
      const res = await this.axios.put(url, body);
      console.debug(`[PUT] Response from ${url}`, res);
      return res.data;
    } catch (error) {
      console.error('http method put err', error);
      return HandleAxiosError(error);
    }
  }

  async delete<T>({
    url,
    body = {},
  }: Omit<IPostParams, 'headers'>): Promise<IResponseServer<T>> {
    try {
      const res = await this.axios.delete(url, body);
      console.debug(`[DELETE] Response from ${url}`, res);
      return res.data;
    } catch (error) {
      console.error('http method delete err', error);
      return HandleAxiosError(error);
    }
  }
}
