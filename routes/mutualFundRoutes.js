const express = require('express')
const router = express.Router()
const mutualFundController = require('../controllers/mutualFundController')
const authMiddleware = require('../middleware/authToken')
const mtfController = require('../controllers/arMtfCalculator')



router.get('/mtfList/:nseSymbol',mtfController.getallMtf)

// router.get('/allAmc',authMiddleware ,mutualFundController.getmainMutalfundAmc)
// router.get('/allMf',authMiddleware ,mutualFundController.getallMFfundType)
// router.get('/schemeDetail/:schemeName', mutualFundController.getSingleSchemeDetail)
// router.get('/assetDetail/:assetName', mutualFundController.getSingleAssetType)


module.exports = router