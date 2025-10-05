import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

export default () => {
    return axios.create({
        baseURL: 'http://localhost:3000/',
        withCredentials: true
    })
};