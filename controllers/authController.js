const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res)=>{

const {username,email,password} = req.body;

const hashed = await bcrypt.hash(password,10);

const user = new User({
username,
email,
password:hashed
});

await user.save();

res.json({message:"User registered"});
};

exports.login = async (req,res)=>{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user) return res.status(400).json({message:"User not found"});

const valid = await bcrypt.compare(password,user.password);

if(!valid) return res.status(400).json({message:"Invalid password"});

const token = jwt.sign({id:user._id},"secretkey");

res.json({token});
};