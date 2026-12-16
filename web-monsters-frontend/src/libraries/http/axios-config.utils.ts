import axios, { AxiosInstance } from 'axios';
import { IResponseServer } from '.';

const instance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_HOST_NAME,
  headers: {
    Authorization: process.env.NEXT_PUBLIC_API_KEY || 'unauthenticated',
    'Content-Type': 'application/json',
    'app-name': 'web-monsters-frontend',
    'app-version': process.env.NEXT_PUBLIC_VERSION,
  },
  withCredentials: true,
});

/* instance.interceptors.response.use(
  (res) => {
    return res;
  },
  async (err) => {
    const originalConfig = err.config;
    // error from refresh endpoint (expired/removed refresh token)
    if (originalConfig.url === '/auth/refresh') return Promise.reject(err);
    // normal way to handle error
    if (originalConfig.url !== '/auth/login' && err.response) {
      // Access Token was expired
      if (err.response.status === 401 && !originalConfig._retry) {
        originalConfig._retry = true;
        try {
          const rs = await instance.get('/auth/refresh');
          console.debug('response from refresh token', rs);
          return instance(originalConfig);
        } catch (_error) {
          return Promise.reject(_error);
        }
      }
    }
    return Promise.reject(err);
  },
);
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function HandleAxiosError(error: any): IResponseServer {
  if (error.response?.data) {
    return {
      statusCode: error.response.status,
      data: null,
      message: error.response.data.message,
    };
  }
  return {
    statusCode: 500,
    data: null,
    message: error.message,
  };
}

export default instance;
