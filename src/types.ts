export type Movie = {
  _id: string;
  title: string;
  description: string;
  actors: string[];
  director: string;
  genre: string;
  rating: number;
  releaseDate: string;
  image: string;
  favorite: boolean;
};

export type GetMoviesParams = {
  actor?: string;
  title?: string;
  search?: string;
  limit?: number;
  favorite?: boolean;
};

export type GetMoviesResponse = {
  data: Movie[];
  meta: {
    total: number;
  };
};

export type MovieCardProps = {
  movieId: string;
  image: string;
  title: string;
  releaseDate: string;
  rating: number;
  favorite: boolean;
};

export type MoviesListProps = {
  movies: Movie[];
};

export type MovieFormDialogProps = {
  movie?: Movie;
  onMovieEdit?: (movie: Movie) => void;
  isOpen: boolean;
  onClose: () => void;
};

export type SearchBarProps = {
  onMoviesLoad: (query: string) => void;
};
