import axios from "axios";
import type { GetMoviesParams, GetMoviesResponse, Movie } from "./types";
import type { MovieFormData } from "./components/MovieFormDialog";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getMovies = (params?: GetMoviesParams) =>
  api.get<GetMoviesResponse>("/movies", { params });

export const getMovieById = (movieId: string) =>
  api.get<Movie>(`/movies/${movieId}`);

export const addMovie = (data: MovieFormData) =>
  api.post<Movie>("/movies", data);

export const deleteMovieById = (movieId: string) =>
  api.delete<Movie>(`/movies/${movieId}`);

export const updateMovie = (movieId: string, data: Partial<MovieFormData>) =>
  api.patch<Movie>(`/movies/${movieId}`, data);
