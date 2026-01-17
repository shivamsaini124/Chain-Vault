//Getting all the required modules
import express from 'express'
import dotenv from 'dotenv';
import cors from 'cors';

//Get all the types 
import type { NextFunction, Request, Response } from 'express';
import type {CorsOptions} from 'cors';

//Configuring environment variables
dotenv.config();
const PORT = process.env.PORT || 3000;
const MODE = process.env.MODE || "dev";
const ALLOWED_ORIGINS: string = process.env.ALLOWED_ORIGINS || "http://localhost:3000,http://localhost:5173";
console.log("Allowed Origins: ", ALLOWED_ORIGINS);

const whitelist : string[] = ALLOWED_ORIGINS.split(',').map(origin => origin.trim());
console.log("Whitelist: ", whitelist);
const corsOptions: CorsOptions = {
    credentials: true,
    origin: function (origin, callback) {
        if(!origin){
            if(MODE === "dev") callback(null, true);
            else callback(new Error('Origin not found'));
        }
        else if (whitelist.indexOf(origin) !== -1) {
        callback(null, true);
        } else {
        callback(new Error('Cors blocked the origin: ' + origin));
        }
    }
}


const app = express();

//Middleware
app.use(express.json());
app.use(cors(corsOptions));

//Importing Routers
import { uploadRouter } from './routes/upload.js';

//Add Routers
app.use("/upload", uploadRouter);

//Global Error Handler Middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err.stack);
    res.status(500).json({ message: "Unexpected error occured" });
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});