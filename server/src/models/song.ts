import {Schema, model, Document} from 'mongoose'

export interface ISong extends Document {
    artist: string,
    song: string,
    category: string;
};

const SongList = new Schema<ISong>({
    artist: {
        type: String,
        required: true,
        trim: true,
    },
    song: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    category: {
        type: String,
        required: true,
        trim: true,
    },
});

export default model<ISong>('User', SongList);