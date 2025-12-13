import axios from 'axios'

const axiosClient = axios.create({
    baseURL: 'https://todo-app-mern-stack-ex8s.onrender.com/api',
    withCredentials: true,
    headers: {"Content-Type": "application/json",}
})

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        'API Error : ' + error.response?.data || error.message
        return Promise.reject(error)
    }
)

export default axiosClient