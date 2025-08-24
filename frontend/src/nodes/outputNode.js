// outputNode.js

import { useState } from 'react';
import { NodeBase } from './NodeBase';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');
  return (
    <NodeBase
      id={id}
      title="Output"
      description="Pipeline output node"
      inputs={[{id:'value'}]}
      nodeType="output"
    >
      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
        <label style={{ fontSize:12 }}>Name</label>
        <input
          type="text"
          value={currName}
          onChange={e=>setCurrName(e.target.value)}
          style={{
            width: Math.max(80, Math.min(300, currName.length * 12)),
            minHeight: 32,
            fontSize: 15,
            background: 'var(--bg-2)',
            color: 'var(--text)',
            border: '1.5px solid var(--border)',
            borderRadius: 10,
            padding: 10,
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            outline: 'none',
            transition: 'all 0.2s',
          }}
        />
        <label style={{ fontSize:12 }}>Type</label>
        <select
          value={outputType}
          onChange={e=>setOutputType(e.target.value)}
          style={{
            minWidth: 80,
            fontSize: 15,
            background: 'var(--bg-2)',
            color: 'var(--text)',
            border: '1.5px solid var(--border)',
            borderRadius: 10,
            padding: 10,
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            outline: 'none',
            transition: 'all 0.2s',
          }}
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </NodeBase>
  );
};
