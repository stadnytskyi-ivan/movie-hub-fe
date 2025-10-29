import { CircularProgress, Paper } from "@mui/material";

export const Loader = () => (
  <Paper
    elevation={0}
    sx={{
      height: 200,
      marginTop: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <CircularProgress />
  </Paper>
);
