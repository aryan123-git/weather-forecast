const mongoose = require('mongoose');

const SearchHistorySchema = new mongoose.Schema({
    location: { type: String, required: true },
    temperature: { type: Number, required: true },
    condition: { type: String },
    advisorySummary: { type: String },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('SearchHistory', SearchHistorySchema);
