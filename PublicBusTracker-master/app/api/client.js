import { create } from "apisauce";
import * as SecureStore from "expo-secure-store";
import * as authStorage from "../context/authStorage";


const PORT = 5000;
const localhost ="192.168.10.5";//VVIP change into your IPv4 address

const apiClient = create({
  baseURL: `http://${localhost}:${PORT}/api`,
});

// apiClient.addAsyncRequestTransform(async(req) => {
//   const token = await authStorage.getUserToken();
//   if (token) {
//     req.headers["Authorization"] = `Bearer ${token}`;
//   }
// });

apiClient.axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await authStorage.getUserToken();
    if (config.url === "/auth/refresh") {
      const refreshToken = await authStorage.getUserRefreshToken();
      config.headers.Authorization = `Bearer ${refreshToken}`;
    } else if (token) config.headers.Authorization = `Bearer ${token}`;
    // config.headers['Content-Type'] = 'application/json';
    return config;
  },
  (err) => {
    return Promise.reject(err);
  }
);

apiClient.axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 || error.response.status === 422) {
      if (originalRequest.url === "/auth/refresh") return Promise.reject(error);
      else if (!originalRequest._retry) {
        originalRequest._retry = true;
        return apiClient.get("/auth/refresh").then(({ status, data }) => {
          if (status === 200) {
            SecureStore.setItemAsync("authToken", data.token);
            apiClient.defaults.headers.common[
              "Authorization"
            ] = `Bearer ${data.token}`;
            return apiClient(originalRequest);
          }
        });
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;

export const url=`http://${localhost}:${PORT}/`