import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const GoBackButton = () => {
  const navigate = useNavigate();

  const handleGoBackClick = () => {
    navigate(-1);
  };
  return (
    <Button startIcon={<ArrowBackIosIcon />} onClick={handleGoBackClick}>
      Go Back
    </Button>
  );
};
