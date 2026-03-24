import axios from "axios";

// Use your PC's local IP for device connection
const API = axios.create({
  baseURL: "http://192.168.0.102:5231/api", // Update with your PC's IP
});

export default API;