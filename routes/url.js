const express= require("express");
const {createShortUrl,getTotalVisits} = require("../controller/url");
const router = express.Router();

router.post('/', createShortUrl);
router.get('/analytics/:shortId', getTotalVisits);



module.exports = router; 