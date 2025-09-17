import axios from "axios";
import config from "../../public/config.json";

const instance = axios.create({
  baseURL: config.VITE_API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});



export default instance;