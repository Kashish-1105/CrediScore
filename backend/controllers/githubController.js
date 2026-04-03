const axios = require('axios');
const Project = require('../models/Project');
const Score = require('../models/Score');
const User = require('../models/User');
const { analyzeUserData } = require('../engines/analysisEngine');

exports.syncGitHubData = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || !user.githubUsername) return res.status(400).json({ message: "GitHub username required." });

    let safeUsername = user.githubUsername.trim();
    if (safeUsername.includes('github.com/')) {
      safeUsername = safeUsername.split('github.com/')[1].split('/')[0];
    }

    const headers = process.env.GITHUB_TOKEN ? { Authorization: `token ${process.env.GITHUB_TOKEN}` } : {};

    const reposRes = await axios.get(`https://api.github.com/users/${safeUsername}/repos?per_page=30`, { headers });
    const reposList = reposRes.data;
    
    await Project.deleteMany({ user: user._id });

    const newProjects = [];
    
    // We limit processing to avoid immediate rate limiting for unauthenticated fetches
    const sliceCount = process.env.GITHUB_TOKEN ? 30 : 10;
    const processList = reposList.slice(0, sliceCount);
    
    for (const r of processList) {
      if (r.fork) continue; 
      
      let langData = {};
      try {
        const langRes = await axios.get(r.languages_url, { headers });
        langData = langRes.data || {};
      } catch (err) {
        console.error("Lang fetch warning");
      }
      
      const newProj = await Project.create({
        user: user._id,
        githubId: r.id.toString(),
        name: r.name,
        url: r.html_url,
        languages: langData,
        commits: r.size, 
        qualityScore: r.stargazers_count * 10
      });
      newProjects.push(newProj);
    }

const ProfileData = require('../models/ProfileData');

    const analytics = await analyzeUserData(newProjects);

    await ProfileData.findOneAndUpdate(
      { user: user._id },
      {
        languagesUsed: analytics.aggregatedLanguages,
        totalRepos: newProjects.length,
        commits: newProjects.reduce((acc, crr) => acc + (crr.commits||0), 0),
        problemsSolved: analytics.simData.problemsSolved,
        difficultyDistribution: analytics.simData.difficultyDistribution,
        activityScore: analytics.simData.activityScore
      },
      { upsert: true, new: true }
    );

    await Score.findOneAndUpdate(
      { user: user._id },
      { ...analytics },
      { upsert: true, new: true }
    );

    res.json({ message: "GitHub Synced successfully", data: analytics });
  } catch (error) {
    console.error(error);
    if (error.response && error.response.status === 403) {
      return res.status(429).json({ message: "GitHub API Rate Limit exceeded. Apply a GITHUB_TOKEN." });
    }
    res.status(500).json({ message: "GitHub sync failed. Invalid username or internal error." });
  }
};

exports.getStats = async (req, res) => {
  try {
    let score = await Score.findOne({ user: req.user._id });
    if (!score) {
      score = await Score.create({ user: req.user._id });
    }
    // Convert to plain object to attach skills later if needed
    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
