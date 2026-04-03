const ProfileData = require('../models/ProfileData');

exports.getProfile = async (req, res) => {
  try {
    const profile = await ProfileData.findOne({ user: req.user._id });
    if (!profile) return res.status(404).json({ message: "No profile data yet. Sync GitHub." });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
