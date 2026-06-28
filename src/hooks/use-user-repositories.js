import { useQuery } from "@tanstack/react-query";
import { getUserRepositories } from "../services/get-user-repositories";

export function useUserRepositories(username) {
  return useQuery({
    queryKey: ["user-repositories", username],
    queryFn: () => getUserRepositories(username),
    enabled: Boolean(username),
    retry: false,
  });
}
