import { Link } from "react-router-dom";
import styles from "./Header.module.scss";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Paper } from "@mui/material";

export const Header = () => {
  return (
    <Paper elevation={1} sx={{ position: "sticky", top: 0, zIndex: 2 }}>
      <header className={styles.movieHeader}>
        <Link to="/">MovieHub</Link>
        <Link to="/favorites">
          <FavoriteIcon />
        </Link>
      </header>
    </Paper>
  );
};
