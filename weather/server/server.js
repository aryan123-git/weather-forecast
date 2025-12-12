const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const weatherRoutes = require('./routes/weather');
const historyRoutes = require('./routes/history');
const { connectDB } = require('./services/dbService');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use('/api/weather', weatherRoutes);
app.use('/api/history', historyRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('Farmer Advisory API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
