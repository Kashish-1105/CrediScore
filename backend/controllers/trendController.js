const Trend = require('../models/Trend');

exports.getTrends = async (req, res) => {
  try {
    const trends = await Trend.find({}).sort({ demandScore: -1 });
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
