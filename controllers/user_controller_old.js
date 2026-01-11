const User = require('../models/user_model.js')
const {v4:uuidv4} = require('uuid')
const {setUser} = require('../service/auth.js')
async function handleUserSignup(req,res){
    const {name,email,password} = req.body
    const createdUser = await User.create({
        name,
        email,
        password

    })
    return res.redirect('/') // after signup we will again redirect them to home page
}

async function handleUserLogin(req,res){

    const {email,password} = req.body

    const user = await User.findOne({email,password})

    if(!user) return res.render('login',{ //redirect to login page
        error: "Invalid Username or Password"
    })

    const sessionId = uuidv4()
    setUser(sessionId,user)
    res.cookie('uid',sessionId)
    return res.redirect('/') // after login we will again redirect them to home page
}

module.exports = {
    handleUserSignup,handleUserLogin
}