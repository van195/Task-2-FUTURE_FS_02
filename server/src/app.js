import express from 'express'
import RouterUser from './routes/authRouter.js';
export const app = express();




app.use('api/user',RouterUser);