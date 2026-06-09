import axios from "axios";

const API = axios.create({
    baseURL:'http://10.87.169.100:8000'
});

export default API;