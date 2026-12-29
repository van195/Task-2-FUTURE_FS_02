import express from 'express'
import {createFollowUp,getFollowUps} from '../controller/folloewUpcontroller.js';
import { authMiddleware } from '../middlewares/authMIddleware.js';
const router = express.Router();

router
.post('/createFollowUp',authMiddleware,createFollowUp)
.get('/getFollowUpLean/:leadId',authMiddleware,getFollowUps)
//.get('/all',GetAllLead)
//.put('/update/:id',UpdateSingleLead)
//.delete('/delete/:id',deleteLead)
    
export default router;
