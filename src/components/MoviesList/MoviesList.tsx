import type { MoviesListProps } from "../../types";
import { MovieCard } from "../MovieCard";
import styles from "./MoviesList.module.scss";

export const MoviesList: React.FC<MoviesListProps> = ({ movies }) => {
  return movies.length > 0 ? (
    <div className={styles.moviesContainer}>
      {movies.map((movie) => (
        <MovieCard
          key={movie._id}
          movieId={movie._id}
          image={movie.image}
          title={movie.title}
          rating={movie.rating}
          releaseDate={movie.releaseDate}
          favorite={movie.favorite}
        />
      ))}
    </div>
  ) : (
    <h2>No movies found</h2>
  );
};
