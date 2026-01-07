
const jwt = require('jsonwebtoken')
const User = require("../models/userModel")
const bcrypt = require('bcrypt');
require('dotenv').config();


const router = require("express").Router()

const cookieOptions = {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    // httpOnly: true,
    // For cross-site cookies in production, browsers require `SameSite=None` and `Secure`.
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
}

//register
router.post('/register',async(req,res)=>{
    const {name, email, password} = req.body
    const hashed = await bcrypt.hash(password,10)
    const user = await User.create({name, email, password : hashed})
    var token = jwt.sign({ 
            email : email,
            name: name
         }, process.env.JWT_SECRET);
         console.log('register: token, cookieOptions', token, cookieOptions)
    res.status(200).cookie('token', token, cookieOptions).json({id : user.id, name : user.name, email : user.email})
})

//login
router.post("/signin",async (req,res)=>{

    //Body
    const {email, password} = req.body
    // const password = req.body.password

    //Validation 
    if(!email || !password || email.trim()==="" || password.trim() === ""){
        return res.status(400).json({
            message:"Missing Credentials",
            success: false
        })
    }

    //does exist
    const dbUser = await User.findOne({
        where: {
            email: email
        }
    })

    if(!dbUser){
        return res.status(404).json({
            message : "There is no such account",
            success: false
        })
    }


    //Check pass
            const ok = await bcrypt.compare(password, dbUser.password);

                if(!ok){
                return res.status(401).json({
                        message : "Invalid credentials",
                        success: false
                })
                }

        //create token
        var token = jwt.sign({ 
            email : dbUser.email,
            name: dbUser.name
         }, process.env.JWT_SECRET);
    // res.cookie('cookieName',randomNumber, { maxAge: 9000000, httpOnly: true });

        res.status(200).cookie('token', token, cookieOptions).json({
            message : "Welcome",
            success: true,
        })
    
})




module.exports = router