//we will write static routes here ( to render the things)

const express = require('express')
const URL = require("../models/url_model.js")
const {restrictTo} = require("../middlewares/auth.js")
const router = express.Router()

router.get('/admin/urls',restrictTo(['ADMIN']),async (req,res) =>{

    const allUrls = await URL.find({})
    return res.render('home',{
        urls:allUrls
    })
})

router.get('/',restrictTo(["NORMAL","ADMIN"]),async (req,res) =>{

    const allUrls = await URL.find({createdBy: req.user?._id})
    return res.render('home',{
        urls:allUrls
    })
})

router.get('/signup',(req,res) =>{ //ui for signup
    return res.render('signup')
})

router.get('/login',(req,res) =>{ //ui for signup
    return res.render('login')
})

module.exports = router