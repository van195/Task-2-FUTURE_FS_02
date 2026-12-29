import express from 'express'
import {createFollowUp,getFollowUps} from '../controller/folloewUpcontroller.js';
const router = express.Router();

router
.post('/createFollowUp',createFollowUp)
//.get('/all',GetAllLead)
.get('/:id',getFollowUps)
//.put('/update/:id',UpdateSingleLead)
//.delete('/delete/:id',deleteLead)
    
export default router;
