import Player from '../components/Player';
import AddPlayerForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getPlayers, addPlayer, deletePlayer, updatePlayer} from "../api/scoutly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import { useNavigate } from "react-router";
function PlayersPage() {

  const [playerState, setPlayerState] = useState({ players: [] });
  const navigate = useNavigate();

  useEffect(() => {
    getPlayers().then(players => {
      setPlayerState({ players: players });
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    position: "",
    team: "",
    rating: "",
    age: ""
  });

  const [editingId, setEditingId] = useState(null);

  //console.log(formState);


  const deleteHandler = (playerIndex) => {
    const players = [...playerState.players];
    const id = players[playerIndex]._id;
    players.splice(playerIndex, 1);
    deletePlayer(id);
    setPlayerState({ players });
  }

  const editHandler = (playerIndex) => {
    const player = playerState.players[playerIndex];
    setFormState({
      name: player.name,
      position: player.position,
      team: player.team,
      rating: player.rating ?? "",
      age: player.age ?? ""
    });
    setEditingId(player._id);
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "name":
        form.name = event.target.value;
        break;
      case "position":
        form.position = event.target.value;
        break;
      case "team":
        form.team = event.target.value;
        break;
      case "rating":
        form.rating = event.target.value;
        break;
      case "age":
        form.age = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const players = playerState.players ? [...playerState.players] : [];
    const form = { ...formState };
    if (form.rating === "") delete form.rating;
    if (form.age === "") delete form.age;

    if (editingId) {
      const updated = { ...form, _id: editingId };
      await updatePlayer(updated);
      setPlayerState({
        players: players.map((player) => player._id === editingId ? updated : player)
      });
      setEditingId(null);
      } else {
   const newPlayer = await addPlayer(form);
    players.push(newPlayer);
    setPlayerState({ players });
  }

  setFormState({ name: "", position: "", team: "", rating: "", age: "" });

}

  return (
    <>
      {/* Player Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {playerState.players.map((player, index) => (
            <Player
              name={player.name}
              position={player.position}
              team={player.team}
              rating={player.rating}
              age={player.age}
              key={player._id}
              viewPlayer={() => navigate(`/players/${player._id}`)}
              editPlayer={() => editHandler(index)}
              deletePlayer={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Player Card Grid */}

      {/* Footer - Add Player Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddPlayerForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            name={formState.name}
            position={formState.position}
            team={formState.team}
            rating={formState.rating}
            age={formState.age}
            editing={editingId !== null}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default PlayersPage;
