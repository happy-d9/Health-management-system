// import axios from "axios";
// import { getToken } from "../utils/auth";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api"
// });

// API.interceptors.request.use((config) => {
//   const token = getToken();
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default API;


// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api"
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("patient_token"); 
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// API.interceptors.request.use((config) => {
//   let token = null;

//   if (localStorage.getItem("admin_token")) {
//     token = localStorage.getItem("admin_token");
//   }

//   else if (localStorage.getItem("doctor_token")) {
//     token = localStorage.getItem("doctor_token");
//   }
//   else if (localStorage.getItem("patient_token")) {
//     token = localStorage.getItem("patient_token");
//   }

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default API;
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  let token =
    localStorage.getItem("patient_token") ||
    localStorage.getItem("doctor_token") ||
    localStorage.getItem("admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api"
// });

// API.interceptors.request.use((config) => {
//   const role = localStorage.getItem("active_role"); 
//   if (role) {
//     const token = localStorage.getItem(`${role}_token`);
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//   }
//   return config;
// });

// export default API;

