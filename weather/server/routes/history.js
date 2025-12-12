const express = require('express');
const router = express.Router();
const { getHistory } = require('../services/dbService');

router.get('/', async (req, res) => {
    try {
        const history = await getHistory();
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
