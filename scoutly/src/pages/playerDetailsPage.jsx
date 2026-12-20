import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getPlayer } from "../api/scoutly-api";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import CardHeader from "@mui/material/CardHeader";
import Chip from "@mui/material/Chip";

function PlayerDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    getPlayer(id).then((playerData) => {
      setPlayer(playerData);
    });
  }, [id]);

  if (!player) {
    return <Typography align="center">Loading...</Typography>;
  }

  if (player.msg) {
    return (
      <Container maxWidth="sm">
        <Typography align="center" sx={{ my: 4 }}>
          {player.msg}
        </Typography>
        <Button variant="contained" onClick={() => navigate("/players")}>
          Back to Players
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" component="main" sx={{ mt: 4 }}>
      <Card
        sx={{
          backgroundColor: "primary.light",
          borderRadius: "3px",
          padding: "20px",
          border: "1px solid",
          borderColor: "primary.main",
          boxShadow: 3,
        }}
      >
        <CardHeader
          title={player.name}
          sx={{
            backgroundColor: "white",
            borderRadius: "3px",
            padding: "20px",
            textAlign: "center",
            "& .MuiCardHeader-title": {
              fontWeight: 700,
              textTransform: "uppercase",
            },
          }}
        />
        <CardContent sx={{ textAlign: "center" }}>
          <Chip
            label={player.position}
            color="primary"
            variant="outlined"
            sx={{ mb: 2 }}
          />

          <Typography variant="h6">Team: {player.team ? player.team : "N/A"}</Typography>
          <Typography variant="h6">Rating: {player.rating ? player.rating : "N/A"}</Typography>
          <Typography variant="h6">Age: {player.age ? player.age : "N/A"}</Typography>
        </CardContent>
        <CardActions sx={{ justifyContent: "center" }}>
          <Button variant="contained" onClick={() => navigate("/players")}>
            Back to Players
          </Button>
        </CardActions>
      </Card>
    </Container>
  );
}

export default PlayerDetailsPage;
