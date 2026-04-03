const Score = require('../models/Score');

exports.getAnalysis = async (req, res) => {
  try {
    const score = await Score.findOne({ user: req.user._id });
    if (!score) return res.status(404).json({ message: "No analysis available." });
    
    // Simulate retrieving GAP info since it's transient during generation (or we could save it to Score)
    // To cleanly map it, let's just return what we have in Score. 
    // In production, `gap` should be stored in Score or a separate model.
    // For now we'll serve the developerPersona which contains market placement info.
    res.json({
      developerPersona: score.developerPersona,
      techRelevance: score.techRelevance,
      gap: score.gap
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
