import express from 'express'
import {CreateUser, logIn} from '../controller/authController.js'
const router = express.Router();

router
.post('/createUser',CreateUser)
.post('/logIn',logIn)
    
export default router;
