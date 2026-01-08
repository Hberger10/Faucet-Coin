import dotenv from 'dotenv';
dotenv.config();


import { mintAndTransfer } from './web3Provider.js';    

import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';



const app = express();
app.use(helmet());

app.use(morgan("tiny"));


app.use(cors({
    origin: `${process.env.CORS_ORIGIN}` || '*'
}));
const nextMint = new Map<string, number>();

app.post("/mint/:wallet", async (req: Request, res: Response, next: NextFunction) => {
    const wallet = req.params.wallet!;
    if (nextMint.has(wallet) && nextMint.get(wallet)! > Date.now()) {
        res.status(400).json(`Try again tomorrow.`);
        return;
    }

    try{
        const tx = await mintAndTransfer(req.params.wallet!);
        res.status(200).json(tx);

    }
    catch(err){
        res.status(500).json("Error: " + err);
    }
    nextMint.set(req.params.wallet!, Date.now() + (1 * 24 * 60 * 60 * 1000));
})
const PORT: number = parseInt(`${process.env.PORT || 3001}`);
app.listen(PORT, () => console.log("Server is listening at " + PORT));