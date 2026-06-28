import { api } from "../lib/axios";

export async function getUserRepositories(username) {
  const response = await api.get(`/users/${username}/repos`, {
    params: {
      per_page: 100,
      type: "owner",
    },
  });

  return response.data;
}
