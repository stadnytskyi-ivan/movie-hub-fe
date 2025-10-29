import { useQuery } from "@tanstack/react-query";
import type { GetMoviesParams } from "../../types";
import { getMovies } from "../../api";

export const useMovies = (params: GetMoviesParams) => {
  return useQuery({
    queryKey: ["movies", params],
    queryFn: () => getMovies(params),
    select: (response) => response.data,
    placeholderData: (prev) => prev,
  });
};
