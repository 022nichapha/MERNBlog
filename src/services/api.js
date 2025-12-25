import axios from "axios";
import TokenService from "./token.service";

// 1. ตรวจสอบชื่อตัวแปรให้ตรงกับใน .env (VITE_Base_URL)
const baseURL = import.meta.env.VITE_Base_URL || "http://localhost:5000/api/v1";

const instance = axios.create({
  baseURL: baseURL, // 2. ใช้ตัวแปรที่เราประกาศไว้ข้างบน
  headers: {
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use(
  (config) => {
    const token = TokenService.getAccessToken();
    if (token) {
      config.headers["x-access-token"] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;
