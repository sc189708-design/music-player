import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import Song from '../models/song';

const router = express.Router();

//create song 
router.post('/', async (req: Request, res: Response) => {
    try {
        const { artist, song, category } = req.body;
        if (!artist || !song || !category) {
            return res.status(400).json({
                message: 'Artist, song and category are required'
            });
        }
        const newSong = await Song.create({
            artist,
            song,
            category,
        });
        return res.status(201).json({
            message: 'song created sucessfully',
            song: newSong,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create song',
        });
    }
});

// Get all songs

router.get('/', async (req: Request, res: Response) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 })
        res.status(200).json({
            count: songs.length,
            songs
        });
    } catch (error) {
        return res.status(500).json({
            message: 'field to fetch songs',
        });
    }
});

// Get single song

router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'invalid song id',
            });
        }

        const findSong = await Song.findById(id);
        if (!findSong) {
            return res.status(404).json({
                message: 'song not found'
            })
        }

        res.status(200).json({
            findSong
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch song',
        });
    }
});

// Update songs 

router.put('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { artist, song, category } = req.body

        if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid song Id',
            });
        }

        const updateSong = await Song.findByIdAndUpdate(id,
            { artist, song, category },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updateSong) {
            return res.status(404).json({
                message: 'song not found'
            });
        }

        return res.status(200).json({
            message: 'song update sucessfully',
            song: updateSong,
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update song',
        });
    }
});

//delete song 

router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid) {
            return res.status(400).json({
                message: 'Invalid song Id'
            });
        }

        const deleteSong = await Song.findByIdAndDelete(id);

        if (!deleteSong) {
            res.status(404).json({
                message: 'song not found'
            });
        }

        res.status(200).json({
            message: 'song deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete song',
        });
    }
});

export default router;