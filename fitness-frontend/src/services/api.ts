import axios, { type InternalAxiosRequestConfig } from "axios";

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (userId) {
        config.headers['X-User-ID'] = userId;
    }
    return config;
}
);


export const getActivities = () => api.get('/activities');
type ActivityPayload = {
    type: string;
    duration: string;
    caloriesBurned: string;
    additionalMetrics?: Record<string, unknown>;
};

export const addActivity = (activity: ActivityPayload) => api.post('/activities', activity);
export const getActivityDetail = (id: string | number) => api.get(`/recommendations/activity/${id}`);