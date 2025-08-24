import { useEffect, useState } from 'react';
import { NodeBase } from './NodeBase';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');
  
 
  const [nodeSize, setNodeSize] = useState({ width: 280, height: 140 });
  useEffect(() => {
    const estimatedNameWidth = Math.max(80, Math.min(360, 20 + currName.length * 10));
    // Add space for the type select + margins
    const typeAreaWidth = 140;
    const innerGutters = 48; // paddings and gaps
    const width = Math.max(280, Math.min(560, estimatedNameWidth + typeAreaWidth + innerGutters));
    setNodeSize({ width, height: 140 });
  }, [currName, inputType]);
  return (
    <NodeBase
      id={id}
      title="Input"
      description="Pipeline input node"
      outputs={[{id:'value'}]}
      style={{ width: nodeSize.width, height: nodeSize.height, paddingBottom: 20 }}
      nodeType="input"
    >
      <div style={{ display:'flex', flexDirection:'row', gap:12, alignItems:'center', width:'100%', marginTop:12 }}>
        <div style={{ display:'flex', flexDirection:'column', flex:1 }}>
          <label style={{ fontSize:12, marginBottom:4 }}>Name</label>
          <input
            type="text"
            value={currName}
            onChange={e=>setCurrName(e.target.value)}
            style={{
              width: '100%',
              minHeight: 40,
              fontSize: 16,
              background: 'var(--bg-2)',
              color: 'var(--text)',
              border: '1.5px solid var(--border)',
              borderRadius: 10,
              padding: '10px 14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
              outline: 'none',
              transition: 'all 0.2s',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <div style={{ display:'flex', flexDirection:'column', minWidth:100 }}>
          <label style={{ fontSize:12, marginBottom:4 }}>Type</label>
          <select
            value={inputType}
            onChange={e=>setInputType(e.target.value)}
            style={{
              width: '100%',
              minHeight: 40,
              fontSize: 16,
              background: 'var(--bg-2)',
              color: 'var(--text)',
              border: '1.5px solid var(--border)',
              borderRadius: 10,
              padding: '10px 14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
              outline: 'none',
              transition: 'all 0.2s',
              boxSizing: 'border-box',
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </NodeBase>
  );
};
