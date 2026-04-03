import { useState, useEffect } from 'react';
import { getScoreData, getProfileInfo, syncGitHub } from '../services/api';
import { Terminal, Code, Cpu, Activity, TrendingUp, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);

  const loadStats = async () => {
    try {
      setLoading(true);
      const scoreData = await getScoreData();
      const profileData = await getProfileInfo();
      setStats(scoreData);
      setProfile(profileData);
    } catch (err) {
      setError('Failed to load stats. Please sync with GitHub.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleSync = async () => {
    try {
      setSyncing(true);
      setError(null);
      await syncGitHub();
      await loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Sync failed.');
    } finally {
      setSyncing(false);
    }
  };

  if (loading && !stats) {
    return <div className="flex items-center justify-center p-12 text-[var(--text-muted)] animate-pulse">Loading core engines...</div>;
  }

  const s = stats || {};
  const p = profile || {};

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-[var(--surface)] p-6 rounded-xl border border-[var(--border-subtle)] shadow-sm">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">Developer Intelligence</h2>
          <p className="text-[var(--text-muted)] mt-1">Performance, Analytics, and Coding Platform metrics.</p>
        </div>
        
        <button 
          onClick={handleSync} 
          disabled={syncing}
          className="px-4 py-2 bg-[var(--primary)] text-white hover:bg-blue-600 shadow-md shadow-blue-500/20 rounded-lg flex items-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw size={18} className={syncing ? "animate-spin" : ""} />
          <span>{syncing ? 'Analyzing...' : 'Sync Data'}</span>
        </button>
      </div>

      {error && <div className="p-4 bg-red-900/20 text-red-500 border border-red-500/30 rounded-lg">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card justify-between bg-gradient-to-br from-[var(--surface)] to-[color-mix(in_srgb,var(--surface)_90%,theme(colors.black))] border-[var(--border-subtle)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
            <Activity size={180} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[var(--text-muted)] mb-2">Algorithm-Weighted Developer Score</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-7xl font-bold bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent transform origin-left hover:scale-105 transition-transform">
                {s.developerScore || 0}
              </span>
              <span className="text-2xl text-[var(--primary)]/80 font-mono">/ 1000</span>
            </div>
            <p className="mt-4 text-[var(--text-muted)] max-w-md leading-relaxed">
              Based on project execution (40%), coding capabilities (30%), scaling technology relevance trends (20%), and consistency (10%).
            </p>
          </div>
          <div className="mt-8 flex space-x-4 relative z-10">
            <div className="px-5 py-2.5 bg-[var(--bg)] border border-[var(--border-subtle)] rounded-lg">
              <span className="text-sm text-[var(--text-muted)]">Hireability Target: </span>
              <span className="font-bold text-[var(--secondary)]">{s.hireabilityScore || 0}%</span>
            </div>
          </div>
        </div>

        <div className="card justify-between hover:border-[var(--primary)] transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[var(--text-muted)] font-medium">Coding Platform Logic</p>
              <h3 className="text-4xl font-bold text-[var(--text)] mt-2">{p.problemsSolved || 0}</h3>
              <p className="text-[var(--primary)] mt-1 text-sm font-medium">Problems Overcome</p>
            </div>
            <div className="p-3 bg-[color-mix(in_srgb,var(--surface)_80%,var(--primary))] rounded-xl">
              <Code size={24} className="text-[var(--accent)]" />
            </div>
          </div>
          <div className="mt-6">
             <div className="flex gap-2">
                <span className="text-xs px-2 py-1 rounded bg-green-900/40 text-green-400 font-mono">Ez: {p.difficultyDistribution?.easy || 0}</span>
                <span className="text-xs px-2 py-1 rounded bg-yellow-900/40 text-yellow-400 font-mono">Md: {p.difficultyDistribution?.medium || 0}</span>
                <span className="text-xs px-2 py-1 rounded bg-red-900/40 text-red-400 font-mono">Hd: {p.difficultyDistribution?.hard || 0}</span>
             </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
