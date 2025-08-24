import { useTheme } from './theme';
import { useStore } from './store';

export const Topbar = () => {
  const { theme, toggle } = useTheme();
  const nodes = useStore(s => s.nodes);
  const edges = useStore(s => s.edges);

  return (
    <div className="vs-topbar">
      <div className="vs-brand">
        <div className="vs-logo">VS</div>
        <div className="vs-brand-text">
    <div className="vs-title">VectorShift</div>
          <div className="vs-subtitle">Visual AI Pipelines</div>
        </div>
      </div>
      <div className="vs-topbar-center">
        <div className="vs-chip">Nodes: <b>{nodes.length}</b></div>
        <div className="vs-chip">Edges: <b>{edges.length}</b></div>
      </div>
      <div className="vs-topbar-actions">
        <button className="vs-toggle" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? '🌙' : '🌞'}
        </button>
      </div>
    </div>
  );
};
