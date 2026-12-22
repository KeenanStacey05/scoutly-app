import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import Chip from "@mui/material/Chip";

const Player = (props) => {
  return (
    <Grid key={props.id} size={{ xs: 12, sm: 6, md: 4 }}>
      <Card
        sx={{
          backgroundColor: props.done ? "success.light" : "primary.light",
          borderRadius: "3px",
          padding: "20px",
          border: "1px solid",
          borderColor: props.done ? "success.main" : "primary.main",
          boxShadow: 3,
        }}
      >
        <CardHeader
          title={props.name}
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

        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "baseline",
              mb: 2,
              padding: "20px",
            }}
          >
            <Chip
              label={props.position}
              color="primary"
              size="small"
              variant="outlined"
              sx={{ mb: 1, fontWeight: 600 }}
            />
            {props.team && (
              <Typography variant="subtitle2" color="text.primary">
                {props.team}
              </Typography>
            )}
          </Box>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
            sx={{ fontStyle: "italic" }}
          >
            Player Rating: {props.rating} | Age: {props.age}
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: "center",
            gap: 1,
            padding: "20px",
          }}
        >
          <Button
            variant="contained"
            size="small"
            onClick={props.viewPlayer}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            View
          </Button>
          
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={props.editPlayer}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            Edit
          </Button>
      
          <Button
            variant="contained"
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={props.deletePlayer}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            Delete
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Player;
