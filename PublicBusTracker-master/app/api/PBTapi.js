import { create } from "apisauce";

const apiClient = create({
    baseURL: `https://pbt-data.herokuapp.com`,
  });

  export default apiClient;

// import axios from "axios";

// let instance = axios.create({ baseURL: "http://localhost:5000/api" });

// instance.interceptors.request.use(
//   async (config) => {
//     let token = localStorage.getItem("token");
//     if (config.url === "/auth/refresh") {
//       let refreshToken = localStorage.getItem("refreshToken");
//       config.headers.Authorization = `Bearer ${refreshToken}`;
//     } else if (token) config.headers.Authorization = `Bearer ${token}`;
//     // config.headers['Content-Type'] = 'application/json';
//     return config;
//   },
//   (err) => {
//     return Promise.reject(err);
//   }
// );

// instance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (error.response.status === 401 || error.response.status === 422) {
//       if (originalRequest.url === "/auth/refresh") return Promise.reject(error);
//       else if (!originalRequest._retry) {
//         originalRequest._retry = true;
//         return instance.get("/auth/refresh").then(({ status, data }) => {
//           if (status === 200) {
//             localStorage.setItem("token", data.token);
//             instance.defaults.headers.common[
//               "Authorization"
//             ] = `Bearer ${localStorage.getItem("token")}`;
//             return instance(originalRequest);
//           }
//         });
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export default instance;