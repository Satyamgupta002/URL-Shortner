const express = require('express')
const {handleGenerateNewShortURL, handleGetAnalyticsById}  = require('../controllers/url_controller.js')
const URL = require('../models/url_model.js')

const router = express.Router()


router.post('/',handleGenerateNewShortURL)
router.get('/analytics/:shortID',handleGetAnalyticsById)
router.get('/:shortID',async (req,res) =>{
    const shortId = req.params.shortID
    
    const entry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        {
        $push: {
            visitHistory:{
                timestamp: Date.now()
            }
        }
        }
    )

    res.redirect(entry.redirectURL)
})

module.exports = router