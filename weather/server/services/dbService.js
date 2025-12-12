const mongoose = require('mongoose');

// In-memory store for fallback
let memoryHistory = [];
let isConnected = false;

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) throw new Error("No Mongo URI");

        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        isConnected = true;
        console.log('MongoDB Connected');
    } catch (error) {
        console.log('MongoDB Connection Failed or not configured. Using In-Memory Fallback.');
        isConnected = false;
    }
};

const saveSearch = async (data) => {
    if (isConnected) {
        const SearchHistory = require('../models/SearchHistory');
        const newSearch = new SearchHistory(data);
        return await newSearch.save();
    } else {
        // Add to beginning, keep only last 5
        data._id = Date.now().toString(); // Mock ID
        data.createdAt = new Date();
        memoryHistory.unshift(data);
        if (memoryHistory.length > 5) memoryHistory.pop();
        return data;
    }
};

const getHistory = async () => {
    if (isConnected) {
        const SearchHistory = require('../models/SearchHistory');
        return await SearchHistory.find().sort({ createdAt: -1 }).limit(5);
    } else {
        return memoryHistory;
    }
}

module.exports = { connectDB, saveSearch, getHistory };
