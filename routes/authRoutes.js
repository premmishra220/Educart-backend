import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

// Sign Up
router.post('/signup', async (req,res)=>{
  try{
    const {name,email,password} = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({name,email,password:hashed});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'1d'});
    res.json({user, token});
  }catch(err){
    res.status(400).json({error: err.message});
  }
});

// Login
router.post('/login', async(req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({error:"User not found"});
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({error:"Invalid credentials"});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'1d'});
    res.json({user, token});
  }catch(err){
    res.status(400).json({error: err.message});
  }
});

export default router;
