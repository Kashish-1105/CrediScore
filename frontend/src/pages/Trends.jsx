const Trends = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">Developer Trends</h2>
        <p className="text-[var(--text-muted)] mt-1">Track your progress and ecosystem trends over time.</p>
      </div>
      
      <div className="card h-96 flex items-center justify-center border-dashed border-2 border-[var(--border-subtle)] bg-transparent shadow-none hover:border-[var(--secondary)] transition-colors">
        <p className="text-[var(--text-muted)]">Historical data charts mapping your trajectory coming soon.</p>
      </div>
    </div>
  );
};

export default Trends;
