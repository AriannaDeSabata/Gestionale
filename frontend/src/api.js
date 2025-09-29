import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_URL_API

})

api.interceptors.request.use(
    function (config) {
    return config

  }, function (error) {
    return Promise.reject(error)
  }
)


export default api