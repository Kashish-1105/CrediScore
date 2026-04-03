const Score = require('../models/Score');

exports.getRoadmap = async (req, res) => {
  try {
    const score = await Score.findOne({ user: req.user._id });
    if (!score) return res.status(404).json({ message: "No data found to generate roadmap. Please sync GitHub." });

    const roadmap = [];
    if (score.techRelevance < 50) {
      roadmap.push({ title: "Adopt TypeScript", desc: "For robust typing and industry standard adherence." });
      roadmap.push({ title: "Explore WebAssembly", desc: "Learn Rust/Wasm for high performance capability." });
    }
    if (score.consistencyScore < 40) {
      roadmap.push({ title: "Daily Habit", desc: "Commit code more consistently to build a strong history matrix." });
    }
    if (score.projectScore < 50) {
      roadmap.push({ title: "Open Source Depth", desc: "Build and publish at least 2 more fully-featured repositories." });
    }

    if (roadmap.length === 0) {
      roadmap.push({ title: "Mastery Level", desc: "You are highly ranked. Start contributing to massive open source software (e.g. React, Node core)." });
    }

    res.json({ roadmap });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
