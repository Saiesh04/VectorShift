import { useState } from 'react';
import { NodeBase } from './NodeBase';
export const ConditionNode = ({ id, data }) => {
  const [expr, setExpr] = useState(data?.expr || 'a > b');
  return (
    <NodeBase id={id} title="Condition" description="Routes based on expression"
      inputs={[{id:'a'},{id:'b'}]} outputs={[{id:'true'},{id:'false'}]} nodeType="condition">
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 12, 
        width: '100%', 
        marginTop: 8,
        padding: '0 4px'
      }}>
        <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>Expression:</label>
        <input 
          type="text" 
          value={expr} 
          onChange={(e)=>setExpr(e.target.value)}
          placeholder="e.g., a > b, value == 10"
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
        />
      </div>
    </NodeBase>
  );
};
