const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  githubId: { type: String, required: false },
  name: { type: String, required: true },
  url: { type: String, required: false },
  languages: { type: Object, default: {} },
  commits: { type: Number, default: 0 },
  qualityScore: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
