import { useQuery } from "@tanstack/react-query";
import { getRepositoryDetails } from "../services/get-repository-details";

export function useRepositoryDetails(fullName) {
  return useQuery({
    queryKey: ["repository-details", fullName],
    queryFn: () => getRepositoryDetails(fullName),
    enabled: Boolean(fullName),
    retry: false,
  });
}
