import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import {connectDB} from './/config/db'

const app = express();
const Port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hey your server is runing successfully');
});

const startServer = async ()=> {
    try{
        await connectDB();
        app.listen(Port, ()=> {
            console.log(`Server is runnig on Port ${Port}`);
        });
    } catch(error){
        console.log(`server faild to start:`, error);
        process.exit(1);
    }
};

startServer();