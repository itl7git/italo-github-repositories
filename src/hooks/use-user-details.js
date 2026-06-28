import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../services/get-user-details";

export function useUserDetails(username) {
  return useQuery({
    queryKey: ["user-details", username],
    queryFn: () => getUserDetails(username),
    enabled: Boolean(username),
    retry: false,
  });
}
