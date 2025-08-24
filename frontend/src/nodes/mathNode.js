import { useState } from 'react';
import { NodeBase } from './NodeBase';
export const MathNode = ({ id, data }) => {
  const [op, setOp] = useState(data?.op || 'add');
  return (
    <NodeBase id={id} title="Math" description="Performs a simple operation"
      inputs={[{id:'a'},{id:'b'}]} outputs={[{id:'result'}]} nodeType="math">
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 12, 
        width: '100%', 
        marginTop: 8,
        padding: '0 4px'
      }}>
        <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>Operation:</label>
        <select 
          value={op} 
          onChange={(e)=>setOp(e.target.value)}
          style={{
            width: '100%',
            height: 36,
            fontSize: 14,
            background: 'rgba(255, 255, 255, 0.15)',
            color: 'white',
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 8,
            padding: '6px 10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            outline: 'none',
            transition: 'all 0.2s',
            boxSizing: 'border-box',
            backdropFilter: 'blur(10px)',
          }}
        >
          <option value="add">Add</option>
          <option value="sub">Subtract</option>
          <option value="mul">Multiply</option>
          <option value="div">Divide</option>
        </select>
      </div>
    </NodeBase>
  );
};
