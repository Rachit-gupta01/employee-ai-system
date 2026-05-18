import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const addEmployee = (data) =>
  API.post("/employees", data);

export const getEmployees = () =>
  API.get("/employees");

export const deleteEmployee = (id) =>
  API.delete(`/employees/${id}`);

export const updateEmployee = (id, data) =>
  API.put(`/employees/${id}`, data);

export const getAIRecommendation = (employee) =>
  API.post("/ai/recommend", employee);