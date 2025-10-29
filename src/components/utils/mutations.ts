import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { GetMoviesResponse, Movie } from "../../types";
import { updateMovie } from "../../api";
import { toast } from "sonner";

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movie: Partial<Movie>) => {
      if (movie._id) {
        return updateMovie(movie._id, { favorite: !movie.favorite });
      }
    },

    onMutate: async (movie) => {
      await queryClient.cancelQueries({ queryKey: ["movies"] });

      const previousData = queryClient.getQueryData<Movie[]>(["movies"]);

      queryClient.setQueryData<GetMoviesResponse>(["movies"], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: old.data.map((oldMovie) =>
            oldMovie._id === movie._id
              ? { ...oldMovie, favorite: !oldMovie.favorite }
              : oldMovie
          ),
        };
      });

      return { previousData };
    },

    onSuccess: (_, movie) => {
      toast.success(
        movie.favorite
          ? "Movie removed from favorites"
          : "Movie added to favorites"
      );
    },

    onError: (_err, _, context) => {
      toast.error("Something went wrong! Please try again later.");
      if (context?.previousData) {
        queryClient.setQueryData(["movies"], context.previousData);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
};
