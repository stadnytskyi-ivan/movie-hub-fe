import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  TextField,
} from "@mui/material";
import type { MovieFormDialogProps } from "../../types";
import CloseIcon from "@mui/icons-material/Close";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";
import { addMovie, updateMovie } from "../../api";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export const movieSchema = z.object({
  title: z.string().min(2, "Title is required(min 2 char)"),
  description: z.string().min(5, "Description is required(min 5 char)"),
  genre: z.string().min(2, "Genre is required(min 2 char)"),
  director: z.string().min(2, "Director is required"),
  releaseDate: z.string().min(1, "Release date is required"),
  rating: z.number("Rating must be a number").min(0).max(10),
  image: z.url("Must be a valid image URL"),
  actors: z.array(z.string().min(1)).min(1, "At least one actor is required"),
  favorite: z.boolean(),
});

export type MovieFormData = z.infer<typeof movieSchema>;

export const MovieFormDialog: React.FC<MovieFormDialogProps> = ({
  movie,
  onMovieEdit,
  isOpen,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: movie ? movie.title : "",
      description: movie ? movie.description : "",
      genre: movie ? movie.genre : "",
      director: movie ? movie.director : "",
      releaseDate: movie
        ? new Date(movie.releaseDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      rating: movie ? movie.rating : 0,
      image: movie ? movie.image : "",
      favorite: movie ? movie.favorite : false,
      actors: movie ? movie.actors : [],
    },
  });
  const queryClient = useQueryClient();
  const onSubmit = async (data: MovieFormData) => {
    try {
      if (movie?._id && onMovieEdit) {
        const response = await updateMovie(movie._id, data);
        const updatedMovie = response.data;
        onMovieEdit(updatedMovie);
        toast.success("Movie updated successfully!");
      } else {
        await addMovie(data);
        toast.success("Movie added successfully!");
      }
      queryClient.invalidateQueries({ queryKey: ["movies"] });
      reset();
      onClose();
    } catch (error) {
      toast.error("Failed to save movie");
    }
  };

  return (
    <Dialog onClose={onClose} open={isOpen} fullWidth maxWidth="sm">
      <DialogTitle>
        Add movie
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        sx={{ display: "flex", flexDirection: "column" }}
      >
        <DialogContent
          dividers
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Title"
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField
            label="Description"
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
            multiline
            rows={3}
          />

          <TextField
            label="Genre"
            {...register("genre")}
            error={!!errors.genre}
            helperText={errors.genre?.message}
          />

          <TextField
            label="Director"
            {...register("director")}
            error={!!errors.director}
            helperText={errors.director?.message}
          />

          <TextField
            label="Release Date"
            type="date"
            {...register("releaseDate")}
            error={!!errors.releaseDate}
            helperText={errors.releaseDate?.message}
            InputLabelProps={{ shrink: true }}
            inputProps={{
              max: new Date().toISOString().split("T")[0],
            }}
          />

          <TextField
            label="Rating (0–10)"
            type="number"
            {...register("rating", { valueAsNumber: true })}
            error={!!errors.rating}
            helperText={errors.rating?.message}
          />

          <TextField
            label="Image URL"
            {...register("image")}
            error={!!errors.image}
            helperText={errors.image?.message}
          />

          <TextField
            label="Actors (comma separated)"
            {...register("actors", {
              setValueAs: (actor: string | string[]) => {
                if (typeof actor !== "string") return actor;
                return actor
                  .split(",")
                  .map((a) => a.trim())
                  .filter(Boolean);
              },
            })}
            error={!!errors.actors}
            helperText={errors.actors?.message}
          />
          <FormControlLabel
            control={<Checkbox {...register("favorite")} />}
            label="Mark as favorite"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {movie ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
