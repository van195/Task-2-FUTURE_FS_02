import express from 'express'
import {createLead, GetAllLead,GetSingleLead,deleteLead,UpdateSingleLead} from '../controller/leadController.js';
const router = express.Router();

router
.post('/createLead',createLead)
.get('/all',GetAllLead)
.get('/:id',GetSingleLead)
.put('/update/:id',UpdateSingleLead)
.delete('/delete/:id',deleteLead)
    
export default router;
