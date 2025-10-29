import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteMovieById, getMovieById } from "../../api";
import type { Movie } from "../../types";
import { Grid, IconButton, Paper, Typography } from "@mui/material";
import { formatDate } from "../../components/utils/utils";
import { GoBackButton } from "../../components/GoBackButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { MovieFormDialog } from "../../components/MovieFormDialog";
import { toast } from "sonner";
import { Loader } from "../../components/Loader";

export const MovieInfoPage = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddDialogOpen = () => {
    setIsAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setIsAddDialogOpen(false);
  };

  const handleMovieChange = (newMovie: Movie) => {
    setMovie(newMovie);
  };

  const navigate = useNavigate();

  const formattedDate = formatDate(movie?.releaseDate || "");

  const loadMovieById = async () => {
    if (!id) {
      return;
    }
    const response = await getMovieById(id);

    if (response) {
      const movie = response.data;
      handleMovieChange(movie);
    }
  };

  const deleteMovie = async () => {
    if (!id) {
      return;
    }

    try {
      await deleteMovieById(id);

      toast.success("Movie deleted successfully!");
      navigate("/");
    } catch (error) {
      toast.error("Failed to delete movie");
    }
  };

  useEffect(() => {
    loadMovieById();
  }, []);

  if (!movie) {
    return <Loader />;
  }
  return (
    <Paper
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        marginTop: 2,
        padding: 2,
        gap: 2,
      }}
    >
      <GoBackButton />
      <Grid display="flex" justifyContent="center" gap={1}>
        <img src={movie.image} alt={movie.title}></img>
        <Grid display="flex" flexDirection="column" alignItems="start">
          <Typography variant="h4" sx={{ color: "text.secondary" }}>
            <strong>{movie.title}</strong>{" "}
            <IconButton onClick={handleAddDialogOpen}>
              <EditIcon />
            </IconButton>
            <IconButton onClick={deleteMovie}>
              <DeleteIcon />
            </IconButton>
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Director:</strong> {movie.director}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Genre:</strong> {movie.genre}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Rating:</strong> {movie.rating}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Release Date:</strong> {formattedDate}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Description:</strong> {movie.description}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <strong>Actors:</strong> {movie.actors.join(", ")}
          </Typography>
        </Grid>
      </Grid>
      {isAddDialogOpen && (
        <MovieFormDialog
          movie={movie}
          onMovieEdit={handleMovieChange}
          isOpen={isAddDialogOpen}
          onClose={handleAddDialogClose}
        />
      )}
    </Paper>
  );
};
