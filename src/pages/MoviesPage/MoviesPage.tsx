import { useState } from "react";
import { MoviesList } from "../../components/MoviesList";
import { SeacrhBar } from "../../components/SearchBar";
import { Button } from "@mui/material";
import { useMovies } from "../../components/utils/queries";
import { toast } from "sonner";
import { Loader } from "../../components/Loader";

const DEFAULT_LIMIT = 8;

export const MoviesPage = () => {
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [titleQuery, setTitleQuery] = useState("");

  const isFavoritesPage = location.pathname.includes("favorites");

  const { data, isLoading, error } = useMovies({
    limit,
    title: titleQuery,
    favorite: isFavoritesPage,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    toast.error("Server Error!");
  }

  const movies = data?.data ?? [];
  const total = data?.meta.total ?? 0;

  const isLoadMoreButton = movies.length < total;

  const handleMoviesLoad = (newTitleQuery: string) => {
    setTitleQuery(newTitleQuery);
    setLimit(DEFAULT_LIMIT);
  };

  const handleLoadMoreClick = () => {
    setLimit((prevLimit) => prevLimit + 12);
  };

  return (
    <>
      <SeacrhBar onMoviesLoad={handleMoviesLoad} />
      <MoviesList movies={movies} />
      {isLoadMoreButton && (
        <Button
          variant="contained"
          sx={{ marginBottom: 2 }}
          onClick={handleLoadMoreClick}
        >
          Load more...
        </Button>
      )}
    </>
  );
};
