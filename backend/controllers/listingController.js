const Listing = require('../models/Listing');

// GET /api/listings
exports.list = async (_req, res) => {
  try {
    const items = await Listing.find().sort({ createdAt: -1 }).limit(100);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
  }
};

// POST /api/listings
exports.create = async (req, res) => {
  try {
    const { title, expiresAt, description } = req.body;
    if (!title || !expiresAt) {
      return res.status(400).json({ message: 'title and expiresAt are required' });
    }
    const doc = await Listing.create({
      title: String(title).trim(),
      expiresAt: new Date(expiresAt),
      status: 'OPEN',
      description: description || ''
    });
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
  }
};

// PATCH /api/listings/:id
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const patch = {};
    if (req.body.title) patch.title = String(req.body.title).trim();
    if (req.body.expiresAt) patch.expiresAt = new Date(req.body.expiresAt);
    if (req.body.status) patch.status = req.body.status;

    const saved = await Listing.findByIdAndUpdate(id, patch, { new: true });
    if (!saved) return res.status(404).json({ message: 'not found' });
    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
  }
};

// DELETE /api/listings/:id
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const del = await Listing.findByIdAndDelete(id);
    if (!del) return res.status(404).json({ message: 'not found' });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
  }
};
