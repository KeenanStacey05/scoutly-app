import express from 'express';
import Player from './PlayerModel';
import asyncHandler from 'express-async-handler';
const router = express.Router(); // eslint-disable-line


// Get a user's Players
router.get('/', async (req, res) => {
    console.log(req.user);
    const Players = await Player.find({ userId: `${req.user._id}`});
    res.status(200).json(Players);
});


// create a Player
router.post('/', asyncHandler(async (req, res) => {
    const newPlayer = req.body;
    newPlayer.userId = req.user._id;
    const Player = await Player(newPlayer).save();
    res.status(201).json(Player);
}));


router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Player.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Player Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Player' });
    }
});

// delete Player
router.delete('/:id', async (req, res) => {
    const result = await Player.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Player' });
    }
});

router.get('/user/:uid', async (req, res) => {
    const Players = await Player.find({ userId: `${req.params.uid}`});
    res.status(200).json(Players);
});

export default router;
