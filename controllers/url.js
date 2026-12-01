const shortid = require("shortid");
const URL = require("../models/url");

async function handlegenerateNewShortURL(req, res) {
    const body = req.body;

    if (!body.url) {
        return res.status(400).json({ error: "URL is required" });
    }

    let originalUrl = body.url.trim();
    if (!originalUrl.startsWith("http://") && !originalUrl.startsWith("https://")) {
        originalUrl = "https://" + originalUrl;
    }

    const shortId = shortid();

    await URL.create({
        shortId: shortId,
        redirectURL: originalUrl,
        visitHistory: [],
        createdBy: req.user._id,
    });

    const allUrls = await URL.find({ createdBy: req.user._id });

    return res.render("home", {
        id: shortId,
        urls: allUrls,
        user: req.user,
    });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });

    if (!result) {
        return res.status(404).json({ error: "Short URL not found" });
    }

    return res.json({
        shortId: result.shortId,
        redirectURL: result.redirectURL,
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

module.exports = {
    handlegenerateNewShortURL,
    handleGetAnalytics,
};
