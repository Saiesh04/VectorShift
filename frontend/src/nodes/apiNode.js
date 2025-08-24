import { useState } from 'react';
import { NodeBase } from './NodeBase';
export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');
  return (
    <NodeBase id={id} title="HTTP Request" description="Calls an API"
      inputs={[{id:'input'}]} outputs={[{id:'response'}]} nodeType="api">
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 12, 
        width: '100%', 
        marginTop: 8,
        padding: '0 4px'
      }}>
        <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>API URL:</label>
        <input 
          type="text" 
          value={url} 
          onChange={(e)=>setUrl(e.target.value)} 
          placeholder="https://api.example.com/endpoint"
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
