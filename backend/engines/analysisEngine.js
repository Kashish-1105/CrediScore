const { calculateTechRelevance } = require('./trendEngine');
const { simulateCodingData } = require('./codingPlatformEngine');

exports.analyzeUserData = async (projects) => {
  let totalCommits = 0;
  let allLanguages = {};
  
  projects.forEach(p => {
    totalCommits += p.commits || 0;
    Object.entries(p.languages || {}).forEach(([lang, bytes]) => {
      if (!allLanguages[lang]) allLanguages[lang] = 0;
      allLanguages[lang] += bytes;
    });
  });

  const repoCount = projects.length;
  
  const { score: techRelevance, gap } = await calculateTechRelevance(allLanguages);
  const simData = simulateCodingData(repoCount, totalCommits, allLanguages);

  const projectScore = Math.min(100, Math.round((repoCount / 20) * 100));
  const consistencyScore = Math.min(100, Math.round(((totalCommits / 50000) * 100) * 0.5 + simData.activityScore * 0.5)); 
  const codingScore = Math.min(100, Math.round((simData.problemsSolved / 300) * 100)); 

  const developerScore = Math.round(
    (projectScore * 0.4) +
    (codingScore * 0.3) +
    (techRelevance * 0.2) +
    (consistencyScore * 0.1)
  ) * 10; 

  const hireabilityScore = Math.min(100, Math.round(developerScore / 10));

  let developerPersona = 'Full-Stack Developer';
  if (allLanguages['Python'] || allLanguages['Java'] || allLanguages['Go']) developerPersona = 'Backend Specialist';
  if ((allLanguages['HTML'] || allLanguages['CSS'] || allLanguages['JavaScript']) && !allLanguages['Python']) developerPersona = 'Frontend Engineer';
  if (gap.missingTechs.length === 0 && codingScore > 80) developerPersona = 'Senior Architect';
  if (gap.missingTechs.length > 0 && codingScore > 70) developerPersona = 'DSA-focused'; 

  return {
    developerScore,
    consistencyScore,
    projectScore,
    techRelevance,
    hireabilityScore,
    developerPersona,
    aggregatedLanguages: allLanguages,
    simData,
    gap
  };
};
