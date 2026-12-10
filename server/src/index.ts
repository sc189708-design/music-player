import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import songRoutes from './routes/songRoutes'
import youtubeRoutes from './routes/youtubeRoutes'

import { connectDB } from './/config/db'

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use('/api/songs', songRoutes);
app.use('/api/youtube', youtubeRoutes);

const Port = process.env.PORT || 4300;

app.get('/', (req, res) => {
    res.send('Hey your server is runing successfully');
});

const startServer = async () => {
    try {
        await connectDB();
        app.listen(Port, () => {
            console.log(`Server is runnig on Port ${Port}`);
        });
    } catch (error) {
        console.log(`server faild to start:`, error);
        process.exit(1);
    }
};

startServer();