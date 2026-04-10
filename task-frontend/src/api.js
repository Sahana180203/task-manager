import axios from "axios";

const BASE = "http://localhost:8080/tasks";

export const getTasks = () => axios.get(BASE);
export const createTask = (title) => axios.post(BASE, { title });
export const updateTask = (id, completed) => axios.patch(`${BASE}/${id}`, { completed });
export const deleteTask = (id) => axios.delete(`${BASE}/${id}`);