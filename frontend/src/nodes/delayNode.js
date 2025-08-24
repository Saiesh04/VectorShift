import { useState } from 'react';
import { NodeBase } from './NodeBase';
export const DelayNode = ({ id, data }) => {
  const [ms, setMs] = useState(data?.ms ?? 500);
  return (
    <NodeBase id={id} title="Delay" description="Waits for a duration"
      inputs={[{id:'in'}]} outputs={[{id:'out'}]} nodeType="delay">
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 12, 
        width: '100%', 
        marginTop: 8,
        padding: '0 4px'
      }}>
        <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>Delay (ms):</label>
        <input 
          type="number" 
          value={ms} 
          min={0} 
          onChange={(e)=>setMs(parseInt(e.target.value||'0'))} 
          placeholder="500"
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
