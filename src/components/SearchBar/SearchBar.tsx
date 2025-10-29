import { Button, TextField } from "@mui/material";
import styles from "./SearchBar.module.scss";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { MovieFormDialog } from "../MovieFormDialog";
import { useState } from "react";
import type { SearchBarProps } from "../../types";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export const SeacrhBar: React.FC<SearchBarProps> = ({ onMoviesLoad }) => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [title, setTitle] = useState("");

  const handleAddDialogOpen = () => {
    setIsAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setIsAddDialogOpen(false);
  };

  const handleSearchClick = () => {
    onMoviesLoad(title);
  };

  const handleResetClick = () => {
    setTitle("");
    onMoviesLoad("");
  };

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const title = event.target.value;
    setTitle(title);
  };

  return (
    <div className={styles.searchBarContainer}>
      <Button
        variant="contained"
        sx={{ whiteSpace: "nowrap" }}
        onClick={handleAddDialogOpen}
      >
        <AddIcon /> Add
      </Button>
      <TextField
        label="Search movie by title(min 2 char)"
        variant="outlined"
        value={title}
        onChange={handleTitleChange}
        sx={{ flexGrow: 1 }}
      />
      <Button
        variant="contained"
        onClick={handleSearchClick}
        disabled={title.length < 2}
      >
        <SearchIcon /> Search
      </Button>
      <Button variant="contained" onClick={handleResetClick}>
        <RestartAltIcon /> Reset
      </Button>
      {isAddDialogOpen && (
        <MovieFormDialog
          isOpen={isAddDialogOpen}
          onClose={handleAddDialogClose}
        />
      )}
    </div>
  );
};
