import express from 'express'
import RouterUser from './routes/authRouter.js';
import helmet from 'helmet';
import cors from 'cors';

export const app = express();


app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/user',RouterUser);