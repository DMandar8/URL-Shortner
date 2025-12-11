const mongoose = require("mongoose");


async function connectToAtlas(url) {
    mongoose.connect(url)
      .then(() => console.log("✅ Connected to MongoDB Atlas"))
      .catch((err) => console.error("❌ MongoDB connection error:", err));
}

module.exports = {
    connectToAtlas,
}