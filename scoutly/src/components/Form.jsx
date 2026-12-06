import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";

const positions = ["Forward", "Midfielder", "Defender", "Goalkeeper"];
const AddPlayerForm = (props) => {
  return (
    <Box
      component="form"
      sx={{
        "& .MuiOutlinedInput-root": { m: 1, width: "30ch" },
      }}
      onSubmit={props.submit}
    >
      <div>
        <TextField
          required
          name="name"
          label="Name"
          value={props.name}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          select
          required
          name="position"
          label="Position"
          value={props.position}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        >
          {positions.map((position) => (
            <MenuItem key={position} value={position}>
              {position}
            </MenuItem>
          ))}
        </TextField>
      </div>

      <div>
        <TextField
          name="team"
          label="Team"
          value={props.team}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          name="rating"
          label="Player Rating (1-10)"
          type="number"
          value={props.rating}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          name="age"
          label="Age"
          type="number"
          value={props.age}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            m: 1,
            p: 1,
            width: "95%",
          }}
        >
          {props.editing ? "Update Player" : "Add Player"}
        </Button>
      </div>
    </Box>
  );
};

export default AddPlayerForm;
