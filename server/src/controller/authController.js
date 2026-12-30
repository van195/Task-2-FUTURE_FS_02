import {userSchema} from '../models/User.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import generateToken from '../utiles/TokenGeneration.js';
export const CreateUser = async(req,res)=>{

  const {FName,LName,Email,Password,Role}=req.body;
  if(!FName || !LName || !Email || !Password) return res.status(400).json({ message: "All fields are required" });;
  try {
    const isEmail = validator.isEmail(Email);
    const isUserExist = await userSchema.findOne({
        where:{Email}
    })
    if(isUserExist) return res.status(403).json({message:' exist user found'});
    if(!isEmail) return res.status(403).json({message:' invalid email'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(Password, salt);
    const create= await userSchema.create({
        FName,
        LName,
        Email,
        Password:hash,
        Role:Role || 'Admin'
    });
    const TokenCreation = generateToken(create);
    res.status(201).json({
      token : TokenCreation,
      userName : create.FName,
      Role:create.Role
    })
  } catch (error) {
    res.status(500).json(error);
  }
}
export const logIn = async(req,res)=>{

  const {Email,Password}=req.body;
  if( !Email || !Password) return res.status(400).json({ message: "All fields are required" });;
  try {
    const isEmail = validator.isEmail(Email);
    const user = await userSchema.findOne({
        where:{Email}
    });
    if(!user) return res.status(404).json('user Not found');
    if(!isEmail) return res.status(403).json('invalid email');
    const isPasswordMatch = await bcrypt.compare(Password, user.Password);
    if(!isPasswordMatch) {
      res.status(404).json('not found')
    }
    const TokenCreation = generateToken(user);
    res.status(201).json({
      message:'logged in',
      token:TokenCreation,
      userName : user.FName
    })
  } catch (error) {
    console.log(error)
    res.status(500).json(error);
  }
}