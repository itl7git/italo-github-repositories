import { api } from "../lib/axios";

export async function getUserDetails(username) {
  const response = await api.get(`/users/${username}`);

  return response.data;
}
