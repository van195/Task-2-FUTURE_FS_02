import express from "express";
import { getDashboardStats, getStaffPerformance } from "../controller/dashboardController.js";
import {authMiddleware,requireAdmin} from "../middlewares/authMIddleware.js";

const router = express.Router();

router.get(
    "/overview",
    authMiddleware,
    requireAdmin,
    getDashboardStats
);
router.get(
    "/staff-performance",
    authMiddleware,
    requireAdmin,
    getStaffPerformance
);

export default router;