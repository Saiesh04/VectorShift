// textNode.js

import { useEffect, useMemo, useRef, useState } from 'react';
import { NodeBase } from './NodeBase';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textAreaRef = useRef(null);

  // Extract variables in double curly brackets e.g. {{inputVar}}
  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const found = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      found.push(match[1]);
    }
    return Array.from(new Set(found));
  }, [currText]);

  // Auto-resize width and height of the node based on textarea content
  const [nodeSize, setNodeSize] = useState({ width: 260, height: 140 });
  useEffect(() => {
    const el = textAreaRef.current;
    if (!el) return;

    // Calculate content dimensions with proper containment
    const lines = currText.split('\n');
    const longestLineLength = Math.max(12, ...lines.map(l => l.length));
    
    // Calculate width with proper constraints to prevent overflow
    const charWidth = 8; // Approximate character width
    const minWidth = 260;
    const maxWidth = 500; // Reasonable max width
    const padding = 40; // Left and right padding
    const calculatedWidth = Math.max(minWidth, Math.min(maxWidth, padding + longestLineLength * charWidth));
    
    // Calculate height with proper constraints
    const lineHeight = 20; // Line height for text
    const minHeight = 140;
    const maxHeight = 300; // Reasonable max height
    const headerHeight = 60; // Title + description + margins
    const labelHeight = 20; // Label height
    const textareaPadding = 24; // Textarea padding
    const textareaHeight = Math.max(60, Math.min(120, lines.length * lineHeight)); // Constrain textarea height
    const calculatedHeight = Math.max(minHeight, Math.min(maxHeight, headerHeight + labelHeight + textareaPadding + textareaHeight));

    setNodeSize({ width: calculatedWidth, height: calculatedHeight });
  }, [currText]);

  return (
    <NodeBase
      id={id}
      title="Text"
      description="Text node"
      inputs={variables.map(v => ({ id: v }))}
      outputs={[{ id: 'output' }]}
      style={{ width: nodeSize.width, height: nodeSize.height }}
      nodeType="text"
    >
      <div style={{ 
        marginTop: 8, 
        width: '100%', 
        boxSizing: 'border-box',
        padding: '0 4px' // Small horizontal padding to prevent edge overflow
      }}>
        <label style={{ fontSize: 12, marginBottom: 4, display: 'block' }}>Text</label>
        <textarea
          ref={textAreaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Type text here. Use {{variable}} to create inputs."
          style={{
            width: '100%',
            height: '60px',
            fontSize: 14,
            background: 'var(--bg-2)',
            color: 'var(--text)',
            border: '1.5px solid var(--border)',
            borderRadius: 10,
            padding: '8px 12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            outline: 'none',
            transition: 'all 0.2s',
            boxSizing: 'border-box',
            resize: 'none',
            overflow: 'hidden',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            lineHeight: 1.4,
            maxWidth: '100%',
          }}
        />
      </div>
    </NodeBase>
  );
};
