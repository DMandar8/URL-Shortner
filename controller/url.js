const { nanoid } = require("nanoid");
const URL = require("../model/url");

async function createShortUrl(req,res) {

    const body = req.body;
    const shortID = nanoid(8);
    if(!body.url) return res.status(400).json({ error: "URL is required." });


    await URL.create({
        shortId: shortID,
        redirectUrl: body.url,
        visitCount: [],
        createdBy: req.user._id,
    });


    return res.render("home",{
        id: shortID, 
    });
}



async function getTotalVisits(req,res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});

    return res.json({
        totalClicks: result.visitCount.length,
        analytics: result.visitCount,
    });
}


module.exports = {
    createShortUrl,
    getTotalVisits,
}