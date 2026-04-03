exports.simulateCodingData = (totalRepos, rawCommits, knownLanguages) => {
  const isHighVolume = totalRepos > 15 || rawCommits > 500;
  
  let problemsSolved = Math.floor(Math.random() * (isHighVolume ? 300 : 100)) + 20;

  const langs = Object.keys(knownLanguages || {}).map(l => l.toLowerCase());
  if (langs.includes('c++') || langs.includes('python') || langs.includes('java')) {
    problemsSolved += 50;
  }

  const easy = Math.floor(problemsSolved * 0.5);
  const medium = Math.floor(problemsSolved * 0.4);
  const hard = problemsSolved - easy - medium;

  const activityScore = Math.min(100, Math.floor((problemsSolved / 350) * 100));

  return {
    problemsSolved,
    difficultyDistribution: { easy, medium, hard },
    activityScore
  };
};
