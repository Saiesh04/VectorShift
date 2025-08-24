// llmNode.js

import { useState } from 'react';
import { NodeBase } from './NodeBase';

export const LLMNode = ({ id, data }) => {
  const [system, setSystem] = useState(data?.system || '');
  const [prompt, setPrompt] = useState(data?.prompt || '');
  return (
    <NodeBase
      id={id}
      title="LLM"
      description="Large Language Model"
      inputs={[{id:'system'},{id:'prompt'}]}
      outputs={[{id:'response'}]}
      nodeType="llm"
    >
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 16, 
        width: '100%', 
        marginTop: 8,
        padding: '0 4px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>System Prompt:</label>
          <input 
            type="text" 
            value={system} 
            onChange={e=>setSystem(e.target.value)} 
            placeholder="System prompt (optional)"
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontSize: 12, marginBottom: 4, color: 'inherit', fontWeight: 600 }}>User Prompt:</label>
          <input 
            type="text" 
            value={prompt} 
            onChange={e=>setPrompt(e.target.value)} 
            placeholder="Enter your prompt here"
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
      </div>
    </NodeBase>
  );
}
