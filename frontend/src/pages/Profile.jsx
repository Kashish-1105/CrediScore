import { useState, useEffect } from 'react';
import { getRoadmap } from '../services/api';

const Profile = () => {
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoadmap().then(data => {
      setRoadmap(data.roadmap || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">Developer Profile</h2>
          <p className="text-[var(--text-muted)] mt-1">Manage your trajectory and generate your dynamic resume.</p>
        </div>
        <button 
          onClick={handlePrint}
          className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg font-medium hover:bg-blue-600 shadow-lg shadow-blue-500/20 transition-all font-mono text-sm print:hidden"
        >
          ⬇ Export PDF Resume
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 print:hidden">
        <div className="card border-[var(--border-subtle)]">
          <h3 className="font-semibold text-lg mb-4 text-[var(--accent)]">Skill Roadmap Generator</h3>
          {loading ? (
            <p className="text-[var(--text-muted)] animate-pulse">Analyzing tech gap...</p>
          ) : roadmap.length === 0 ? (
            <p className="text-[var(--text-muted)]">Please sync your GitHub on the Dashboard to calculate your roadmap.</p>
          ) : (
            <div className="space-y-4">
              {roadmap.map((item, idx) => (
                <div key={idx} className="flex flex-col p-4 bg-[var(--bg)] border border-[var(--border-subtle)] rounded-lg border-l-4 border-l-[var(--secondary)]">
                  <span className="font-bold text-[var(--text)]">{item.title}</span>
                  <span className="text-[var(--text-muted)] text-sm mt-1">{item.desc}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Hidden printable resume section that only shows during window.print() */}
      <div className="hidden print:block absolute inset-0 bg-white text-black p-12">
        <h1 className="text-4xl font-bold border-b-2 border-black pb-4 mb-4">Software Engineer Resume</h1>
        <p className="text-xl">Generated actively by CrediScore Analysis Engine.</p>
        <h2 className="text-2xl font-bold mt-8 mb-2">Actionable Strengths</h2>
        <ul className="list-disc ml-6 space-y-2">
          {roadmap.map((item, id) => <li key={id}>{item.title} - <em>{item.desc}</em></li>)}
        </ul>
      </div>
    </div>
  );
};

export default Profile;
