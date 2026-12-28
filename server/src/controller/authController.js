import {userSchema} from '../models/User.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
export const CreateUser = async(req,res)=>{

  const {FName,LName,Email,Password}=req.body;
  if(!FName || !LName || !Email || !Password) return;
  try {
    const isEmail = validator.isEmail(Email);
    const isUserExist = await userSchema.findOne({
        where:{Email}
    })
    if(isUserExist) return;
    if(!isEmail) return;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash("B4c0/\/", salt);
    const create= await userSchema.create({
        FName,
        LName,
        Email,
        Password:hash
    })
    res.status(201).json('created')
  } catch (error) {
    res.status(500).json(error);
  }
}