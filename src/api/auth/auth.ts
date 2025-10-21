import axios from "axios"
import {LoginData, RegisterData} from "../../types/auth";
import {api} from "../config";

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const handleError = (error: any) => {
    if (axios.isAxiosError(error)) {
        return Promise.reject(error.response?.data?.message || "Ошибка соединения")
    }
    return Promise.reject("Неизвестная ошибка")
}

export const loginUser = async (data: LoginData) => {
    try {
        const res = await api.post("/auth/login", data)
        if (res.data.token) {
            localStorage.setItem('token', res.data.token);
        }
        return res.data
    } catch (error) {
        return handleError(error)
    }
}

export const registerUser = async (data: RegisterData) => {
    try {
        const res = await api.post("/auth/register", data)
        return res.data
    } catch (error) {
        return handleError(error)
    }
}
