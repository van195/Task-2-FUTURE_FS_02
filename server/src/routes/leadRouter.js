import express from 'express'
import {createLead, GetAllLead,GetSingleLead,deleteLead,UpdateSingleLead, getMyLeads, updateLeadStatus, assignLead,getSearchedLead} from '../controller/leadController.js';
import { authMiddleware,requireAdmin } from '../middlewares/authMIddleware.js';
const router = express.Router();

router
.post('/createLead',createLead)
.get('/all',GetAllLead)
.put('/update/:id',UpdateSingleLead)
.delete('/delete/:id',deleteLead)
    


// Public contact form
router.post("/createLead", createLead);

// Admin operations
router
    .get("/all", authMiddleware, GetAllLead,getSearchedLead)
    .get("/find", authMiddleware,getSearchedLead)
    .post("/assign/:id", authMiddleware, requireAdmin, assignLead)
    .delete("/delete/:id", authMiddleware, requireAdmin, deleteLead);

// Authenticated staff and admin operations
router
    .get("/my-leads", authMiddleware, getMyLeads)
    .get("/:id", authMiddleware, GetSingleLead)
    .put("/status/:id", authMiddleware, updateLeadStatus);

// Existing general update: Admin only
router.put("/update/:id", authMiddleware, requireAdmin, UpdateSingleLead);
export default router;
