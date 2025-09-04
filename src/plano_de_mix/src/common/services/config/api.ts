import axios from "axios";
import env from "@/common/config/env";
import authTokens from "@/common/config/token";

const api = axios.create({
  baseURL: `${env.apiUrl}/`,
});

api.interceptors.request.use((config) => {
  const accessToken = authTokens.access.get();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error?.config;

    if (error?.response?.status === 401) {
      if (!config.sent) {
        config.sent = true;

        // const succellfulyRefreshed = await RefreshAccessToken();

        // if (succellfulyRefreshed) {
        //   config.headers = {
        //     ...config.headers,
        //     authorization: `Bearer ${authTokens.access.get()}`,
        //   };

        //   return api(config);
        // }
      }

      authTokens.access.remove();
      authTokens.refresh.remove();
    }

    return Promise.reject(error);
  }
);

export default api;
