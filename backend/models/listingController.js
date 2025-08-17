const Listing = require('../models/Listing');

exports.list = async (_req, res) => {
  try {
    const items = await Listing.find().sort({ createdAt: -1 }).limit(100);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
  }
};
