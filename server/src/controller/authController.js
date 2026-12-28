import {userSchema} from '../models/User/userSchema.js';
export const CreateUser = async(req,res)=>{

  const {FName,LName,Email,Password}=req.body;
  try {
    const isUserExist = await userSchema.findOne({
        where:{Email}
    })
    if(isUserExist) return;
    const create= await userSchema.create({
        FName,
        LName,
        Email,
        Password
    })
    res.status(201).json('created')
  } catch (error) {
    res.status(500).json(error);
  }
}