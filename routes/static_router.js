const express = require('express')
const URL = require("../models/url_model.js")

const router = express.Router()

router.get('/',async (req,res) =>{
    const allUrls = await URL.find({})
    return res.render('home',{
        urls:allUrls
    })
})

module.exports = router