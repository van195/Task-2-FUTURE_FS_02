import express from 'express'
import {createLead, GetAllLead,GetSingleLead,deleteLead} from '../controller/leadController.js';
const router = express.Router();

router
.post('/createLead',createLead)
.get('/all',GetAllLead)
.get('/:id',GetSingleLead)
//.put('/update/:id',logIn)
.delete('/delete/:id',deleteLead)
    
export default router;
