import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import type { MovieCardProps } from "../../types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/utils";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useToggleFavorite } from "../utils/mutations";

export const MovieCard: React.FC<MovieCardProps> = ({
  movieId,
  image,
  title,
  rating,
  releaseDate,
  favorite,
}) => {
  const formattedDate = formatDate(releaseDate);

  const toggleFavorite = useToggleFavorite();

  const handleFavoriteClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite.mutate({ _id: movieId, favorite: favorite });
  };

  return (
    <Card
      sx={{
        position: "relative",
        "&:hover": {
          color: "inherit",
        },
        "&:hover .favorite-button": {
          opacity: 1,
        },
      }}
      component={Link}
      to={`/${movieId}`}
    >
      <CardActionArea
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
        }}
      >
        <CardMedia component="img" image={image} alt={title} height={400} />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {title}
          </Typography>
          <Grid container direction="row">
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <strong>Rating:</strong> {rating}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <strong>Release Date:</strong> {formattedDate}{" "}
            </Typography>
          </Grid>
        </CardContent>
      </CardActionArea>
      <IconButton
        className="favorite-button"
        onClick={handleFavoriteClick}
        color={favorite ? "primary" : "default"}
        sx={{
          opacity: 0,
          transition: "opacity 0.3s",
          position: "absolute",
          right: 0,
          bottom: 0,
        }}
      >
        <FavoriteIcon fontSize="small" />
      </IconButton>
    </Card>
  );
};
