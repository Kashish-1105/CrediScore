const Trend = require('../models/Trend');

const INITIAL_TRENDS = [
  { technologyName: 'rust', demandScore: 98, tier: 'S' },
  { technologyName: 'go', demandScore: 95, tier: 'S' },
  { technologyName: 'typescript', demandScore: 96, tier: 'S' },
  { technologyName: 'python', demandScore: 99, tier: 'S' },
  { technologyName: 'javascript', demandScore: 85, tier: 'A' },
  { technologyName: 'java', demandScore: 80, tier: 'A' },
  { technologyName: 'c#', demandScore: 82, tier: 'A' },
  { technologyName: 'c++', demandScore: 84, tier: 'A' },
  { technologyName: 'kotlin', demandScore: 88, tier: 'A' },
  { technologyName: 'swift', demandScore: 87, tier: 'A' },
  { technologyName: 'ruby', demandScore: 60, tier: 'B' },
  { technologyName: 'php', demandScore: 55, tier: 'B' },
  { technologyName: 'c', demandScore: 70, tier: 'B' },
  { technologyName: 'objective-c', demandScore: 40, tier: 'C' },
  { technologyName: 'r', demandScore: 65, tier: 'B' }
];

exports.seedTrends = async () => {
  const count = await Trend.countDocuments();
  if (count === 0) {
    await Trend.insertMany(INITIAL_TRENDS);
    console.log('Trend Engine: Initial trends seeded.');
  }
};

exports.calculateTechRelevance = async (languages) => {
  let score = 0;
  let totalBytes = 0;
  
  if (!languages || Object.keys(languages).length === 0) return { score: 0, gap: { missingTechs: [], outdatedTechs: [] } };

  const missingTechs = [];
  const outdatedTechs = [];
  const trendsList = await Trend.find({});

  for (const [lang, bytes] of Object.entries(languages)) {
    const l = lang.toLowerCase();
    totalBytes += bytes;
    
    const matchedTrend = trendsList.find(t => t.technologyName === l);

    if (matchedTrend) {
      if (matchedTrend.tier === 'S') score += bytes * 1.5;
      else if (matchedTrend.tier === 'A') score += bytes * 1.0;
      else if (matchedTrend.tier === 'B') score += bytes * 0.5;
      else {
        score += bytes * 0.2;
        outdatedTechs.push(lang);
      }
    } else {
      score += bytes * 0.2; 
      outdatedTechs.push(lang);
    }
  }

  const sTierTechs = trendsList.filter(t => t.tier === 'S').map(t => t.technologyName);
  const userLangs = Object.keys(languages).map(l => l.toLowerCase());
  
  for (const st of sTierTechs) {
    if (!userLangs.includes(st)) {
      missingTechs.push(st);
    }
  }

  let normalizedScore = totalBytes === 0 ? 0 : (score / (totalBytes * 1.5)) * 100;
  
  return {
    score: Math.min(100, Math.round(normalizedScore)),
    gap: {
      missingTechs: missingTechs.slice(0, 3), 
      outdatedTechs: [...new Set(outdatedTechs)]
    }
  };
};
