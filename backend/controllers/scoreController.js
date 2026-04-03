const Score = require('../models/Score');

exports.getScore = async (req, res) => {
  try {
    const score = await Score.findOne({ user: req.user._id });
    if (!score) return res.status(404).json({ message: "No scores calculated yet." });
    
    res.json({
      developerScore: score.developerScore,
      consistencyScore: score.consistencyScore,
      projectScore: score.projectScore,
      techRelevance: score.techRelevance,
      hireabilityScore: score.hireabilityScore
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
