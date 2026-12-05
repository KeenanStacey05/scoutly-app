import Player from '../components/Player';
import AddPlayerForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getPlayers, addPlayer, deletePlayer, updatePlayer } from "../api/scoutly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function PlayersPage() {

  const [playerState, setPlayerState] = useState({ players: [] });

  useEffect(() => {
    getPlayers().then(players => {
      setPlayerState({ players: players });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "Low"
  });

  //console.log(formState);

  const doneHandler = (playerIndex) => {
    const players = [...playerState.players];
    players[playerIndex].done = !players[playerIndex].done;
    updatePlayer(players[playerIndex]);
    setPlayerState({ players });
  }

  const deleteHandler = (playerIndex) => {
    const players = [...playerState.players];
    const id = players[playerIndex]._id;
    players.splice(playerIndex, 1);
    deletePlayer(id);
    setPlayerState({ players });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "description":
        form.description = event.target.value;
        break;
      case "deadline":
        form.deadline = event.target.value;
        break;
      case "priority":
        form.priority = event.target.value;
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
    const newPlayer = await addPlayer(form);
    players.push(newPlayer);
    setPlayerState({ players });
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
              title={player.title}
              description={player.description}
              deadline={player.deadline}
              done={player.done}
              priority={player.priority}
              key={player._id}
              markDone={() => doneHandler(index)}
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
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default PlayersPage;
