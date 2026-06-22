import axios from "axios";
// Set config defaults when creating the instance
const myAxios = axios.create({
    baseURL: 'http://localhost:8080/api',
});
// Alter defaults after instance has been created
myAxios.defaults.withCredentials = true;
// Add a request interceptor
myAxios.interceptors.request.use(function (config) {
    console.log("我要发请求:",config);
    // Do something before request is sent
        return config;
    }, function (error) {
        // Do something with request error
        return Promise.reject(error);
    },
    { }
);

// Add a response interceptor
myAxios.interceptors.response.use(function onFulfilled(response) {
    console.log("我收到请求",response);
    //未登录跳转到登录页
    if (response?.data.code === 40100) {
        localStorage.removeItem('token');
        const redirectUrl=window.location.href;
        window.location.href = `/user/login?redirect=${redirectUrl}`;
    }
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response.data;
}, function onRejected(error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
});
export default myAxios;