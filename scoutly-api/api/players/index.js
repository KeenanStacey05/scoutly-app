import express from 'express';
import Player from './playerModel';
import asyncHandler from 'express-async-handler';
const router = express.Router(); // eslint-disable-line


// Get a user's Players
router.get('/', async (req, res) => {
    console.log(req.user);
    const players = await Player.find({ userId: `${req.user._id}`});
    res.status(200).json(players);
});

// Get a Player by ID
router.get('/:id', async (req, res) => {
    const player = await Player.findOne({
        _id: req.params.id,
        userId: req.user._id
    });
    if (player) {
        res.status(200).json(player);
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Player' });
    }
});


// create a Player
router.post('/', asyncHandler(async (req, res) => {
    const newPlayer = req.body;
    newPlayer.userId = req.user._id;
    const player = await Player(newPlayer).save();
    res.status(201).json(player);
}));


router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    if (req.body.userId) delete req.body.userId;
    const result = await Player.updateOne({
        _id: req.params.id,
        userId: req.user._id
    }, req.body, { runValidators: true });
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
        userId: req.user._id
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Player' });
    }
});

export default router;
