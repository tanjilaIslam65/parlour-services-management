import axios from 'axios';
import {apiBaseURL} from "./baseURL";

const api = axios.create({
  baseURL: apiBaseURL,
  headers: {
    'Content-Type': 'application/json',
     'Accept': 'application/json',
  }
});

export default api;
