import axios from 'axios';

export const api = axios.create({
    baseURL: 'https://localhost:3000/api/v1', // Replace with your API base URL
    headers: {
        'Content-Type': 'application/json',
    },
});

export const signup = async (name: string, email: string, password: string) => {
    return await api.post('/auth/signup', { name, email, password });
}