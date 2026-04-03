import axios from "axios";

const API_URL = "http://localhost:5000"; // Flask backend

export const loginUser = async (data) => {
  const response = await axios.post(`${API_URL}/login`, data);
  return response.data;
};