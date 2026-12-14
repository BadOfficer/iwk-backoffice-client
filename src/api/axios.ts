import axios, { AxiosError } from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.error(
    'VITE_API_URL is not set. Create a .env file (see .env.example) and restart the dev server.'
  );
}

export const instance = axios.create({
  baseURL: API_URL,
});

instance.interceptors.response.use(
  (response) => {
    // Without a valid API URL the request hits the frontend host itself,
    // which answers with index.html (200 OK) instead of JSON.
    if (typeof response.data === 'string' && /^\s*</.test(response.data)) {
      return Promise.reject(
        new Error(
          `API returned HTML instead of JSON for "${response.config.url}". Check VITE_API_URL.`
        )
      );
    }

    return response;
  },
  (error: AxiosError<{ message?: string }>) => {
    const message = error.response?.data?.message || 'Something went wrong';

    return Promise.reject(new Error(message));
  }
);
