const mongoose = require('mongoose');

const ProfileDataSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  languagesUsed: { type: Object, default: {} },
  totalRepos: { type: Number, default: 0 },
  commits: { type: Number, default: 0 },
  problemsSolved: { type: Number, default: 0 },
  difficultyDistribution: {
    easy: { type: Number, default: 0 },
    medium: { type: Number, default: 0 },
    hard: { type: Number, default: 0 }
  },
  activityScore: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('ProfileData', ProfileDataSchema);
