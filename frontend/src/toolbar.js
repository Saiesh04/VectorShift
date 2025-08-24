import { useMemo, useState } from 'react';
import { DraggableNode } from './draggableNode';

const BUILT_INS = [
  { type: 'customInput', label: 'Input', icon: '🟢' },
  { type: 'llm', label: 'LLM', icon: '🤖' },
  { type: 'customOutput', label: 'Output', icon: '🔻' },
  { type: 'text', label: 'Text', icon: '📝' },
];
const EXTRA = [
  { type: 'math', label: 'Math', icon: '➗' },
  { type: 'delay', label: 'Delay', icon: '⏱️' },
  { type: 'condition', label: 'Condition', icon: '🔀' },
  { type: 'combine', label: 'Combine', icon: '🔗' },
  { type: 'api', label: 'HTTP', icon: '🌐' },
];

export const PipelineToolbar = () => {
  const [query, setQuery] = useState('');
  const filteredBuiltins = useMemo(() => BUILT_INS.filter(i => i.label.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredExtra = useMemo(() => EXTRA.filter(i => i.label.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <aside className="vs-toolbar">
      <div className="vs-toolbar-header">
        <input className="vs-search" placeholder="Search nodes…" value={query} onChange={(e)=>setQuery(e.target.value)} />
      </div>
      <div className="vs-section">
        <div className="vs-section-title">Core</div>
        <div className="vs-grid">{filteredBuiltins.map((n) => (<DraggableNode key={n.type} {...n} />))}</div>
      </div>
      <div className="vs-section">
        <div className="vs-section-title">Utilities</div>
        <div className="vs-grid">{filteredExtra.map((n) => (<DraggableNode key={n.type} {...n} />))}</div>
      </div>
      <div className="vs-footer">
    <div className="vs-tip">Tip: Use {'{{variable}}'} in Text to add inputs.</div>
      </div>
    </aside>
  );
};
