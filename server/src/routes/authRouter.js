import express from 'express'
import {CreateUser} from '../controller/authController.js'
const router = express.Router();

router.post('/createUser',CreateUser)
    
export default router;
