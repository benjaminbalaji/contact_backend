const express = require('express');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const userDB =  require("../schema/userSchema");
const userSchema = require('../schema/userSchema');

//@desc register user
//@route POST /api/users
//@access public
const registerUser = asyncHandler(async (req, res) =>{
    const {username, email, password} = req.body;
    if(!username || !email || !password){
        res.status(400)
        throw new Error("all fields are mandatory")
    }

    const alreadyMail = await userDB.findOne({email})
    if(alreadyMail){
        res.status(400)
        throw new Error("Email already exists")
    }
    //hash the password
    const hashedPass = await bcrypt.hash(password, 10)
    console.log("Hashed Password",hashedPass);
    const user = await userDB.create({
        username,
        email,
        password: hashedPass
    })
    if(user){
        res.status(200).json({
            _id: user.id,
            email: user.email
        })
    }
    else{
        res.status(400)
        throw new Error("user data not valid")
    }
    
})

//@desc user current information
//@route POST /api/users
//@access private
const currentUser = asyncHandler(async (req, res) =>{
    res.json(req.user)
})

//@desc login user
//@route POST /api/users
//@access public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("Fill all the values");
    }

    const user = await userDB.findOne({ email });

    if (!user) {
        res.status(401);
        throw new Error("User not found");
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        res.status(401);
        throw new Error("Invalid password");
    }

    // Generate token
    const accessToken = jwt.sign(
        {
            user: {
                username: user.username,
                email: user.email,
                id: user.id
            }
        },
        process.env.TOKEN,
        { expiresIn: "60m" }
    );

    res.status(200).json({ accessToken });
});


module.exports = {registerUser, currentUser, loginUser}