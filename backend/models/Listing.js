const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    expiresAt: { type: Date, required: true },
    status: { type: String, enum: ['OPEN','CLOSED','EXPIRED'], default: 'OPEN' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Listing', ListingSchema);
