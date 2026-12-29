import express from 'express'
import RouterUser from './routes/authRouter.js';
import RouterLeads from './routes/leadRouter.js';
import RouterFollowLead from './routes/followLeadRouter.js';
import DashboardRoutes from "./routes/dashboardRouter.js";
import helmet from 'helmet';
import cors from 'cors';

export const app = express();


app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/user',RouterUser);
app.use('/api/lead',RouterLeads);
app.use('/api/followUpLead',RouterFollowLead);
app.use("/api/dashboard", DashboardRoutes);