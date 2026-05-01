import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export const api = axios.create({ baseURL: BASE_URL });

export const fetchUsers = async () => {
  const { data } = await api.get("/");
  return data;
};

export const createUser = async (user) => {
  const { data } = await api.post("/", user);
  return data;
};

export const updateUser = async ({ id, ...user }) => {
  const { data } = await api.put(`/${id}`, user);
  return data;
};

export const deleteUser = async (id) => {
  await api.delete(`/${id}`);
  return id;
};
