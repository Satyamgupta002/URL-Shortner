const { nanoid } = require("nanoid");

const URL = require('../models/url_model')

async function handleGenerateNewShortURL(req,res){

    const body = req.body

    if(!body.url) return res.status(400).json({error:'url is required'})

    const shortID = nanoid(8)  // it will generate 8 character id for the given url

    await URL.create({

        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy: req.user?._id

    })

    return res.render("home",{
        id:shortID
    })
}

async function handleGetAnalyticsById(req,res){
    const shortId = req.params.shortID
    const resultURL = await URL.findOne({shortId})
    return res.json({
        totalClicks:resultURL.visitHistory.length,
        analytics: resultURL.visitHistory
    })
}

module.exports = {handleGenerateNewShortURL,handleGetAnalyticsById}