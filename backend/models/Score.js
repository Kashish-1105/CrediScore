const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  developerScore: { type: Number, default: 0 },
  consistencyScore: { type: Number, default: 0 },
  projectScore: { type: Number, default: 0 },
  techRelevance: { type: Number, default: 0 },
  hireabilityScore: { type: Number, default: 0 },
  developerPersona: { type: String, default: 'Unclassified' },
  gap: { type: Object, default: { missingTechs: [], outdatedTechs: [] } }
}, { timestamps: true });

module.exports = mongoose.model('Score', ScoreSchema);
