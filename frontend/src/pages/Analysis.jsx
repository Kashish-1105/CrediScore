import { useState, useEffect } from 'react';
import { getAnalysisData } from '../services/api';
import { Network, AlertTriangle, CheckCircle2 } from 'lucide-react';

const Analysis = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalysisData().then(setData).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-[var(--text-muted)] animate-pulse">Loading analysis matrix...</div>;
  if (!data?.gap) return <div className="p-8 text-[var(--text-muted)]">No analysis available. Please sync GitHub on the Dashboard.</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">Skill vs Market Gap</h2>
        <p className="text-[var(--text-muted)] mt-1">Analysis of your technology stack compared to industry trends.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card hover:border-red-500/50 transition-colors">
          <div className="flex items-center space-x-2 mb-4 text-red-400">
            <AlertTriangle />
            <h3 className="font-semibold text-lg text-[var(--text)]">Missing Market Leaders</h3>
          </div>
          <p className="text-[var(--text-muted)] text-sm mb-4">S-Tier technologies extremely high in demand absent from your logic history.</p>
          {data.gap.missingTechs.length === 0 ? (
            <div className="text-emerald-400 flex items-center space-x-2"><CheckCircle2 size={16}/><span>Your stack is exceptionally optimized!</span></div>
          ) : (
             <div className="flex flex-wrap gap-2">
               {data.gap.missingTechs.map(t => <span key={t} className="px-3 py-1 bg-red-900/20 text-red-300 rounded-md border border-red-500/30 font-medium capitalize">{t}</span>)}
             </div>
          )}
        </div>

        <div className="card hover:border-yellow-500/50 transition-colors">
          <div className="flex items-center space-x-2 mb-4 text-yellow-400">
            <Network />
            <h3 className="font-semibold text-lg text-[var(--text)]">Deprecation Flags</h3>
          </div>
          <p className="text-[var(--text-muted)] text-sm mb-4">Technologies identified in your stack that are losing primary industry demand.</p>
          {data.gap.outdatedTechs.length === 0 ? (
            <div className="text-emerald-400 flex items-center space-x-2"><CheckCircle2 size={16}/><span>No deprecated tech detected!</span></div>
          ) : (
             <div className="flex flex-wrap gap-2">
               {data.gap.outdatedTechs.map(t => <span key={t} className="px-3 py-1 bg-yellow-900/20 text-yellow-300 rounded-md border border-yellow-500/30 font-medium capitalize">{t}</span>)}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Analysis;
