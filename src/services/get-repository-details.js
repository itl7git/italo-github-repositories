import { api } from "../lib/axios";

export async function getRepositoryDetails(fullName) {
  const response = await api.get(`/repos/${fullName}`);

  return response.data;
}
