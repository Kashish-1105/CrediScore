require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const githubRoutes = require('./routes/github');
const featuresRoutes = require('./routes/features');
const profileRoutes = require('./routes/profile');
const analysisRoutes = require('./routes/analysis');
const scoreRoutes = require('./routes/score');
const trendsRoutes = require('./routes/trends');
const { seedTrends } = require('./engines/trendEngine');

// Check and seed trends
seedTrends();

// API Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/features', featuresRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/api/score', scoreRoutes);
app.use('/api/trends', trendsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

