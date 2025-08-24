import { Handle, Position } from 'reactflow';

export const NodeBase = ({ id, title, description, inputs = [], outputs = [], children, style = {}, nodeType = 'default' }) => {
  const baseStyle = {
    minWidth: 220,
    minHeight: 80,
    borderRadius: 12,
    border: '1.5px solid var(--node-border)',
    background: 'var(--node-bg)',
    color: 'var(--text)',
    boxShadow: 'var(--shadow)',
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    boxSizing: 'border-box',
    position: 'relative',
    ...style,
  };
  const headerStyle = { fontSize: 14, fontWeight: 700, letterSpacing: 0.5 };
  const descStyle = { fontSize: 12, opacity: 0.8 };

  // Generate CSS class based on node type
  const getNodeClass = () => {
    const typeMap = {
      'input': 'input-node',
      'output': 'output-node',
      'llm': 'llm-node',
      'api': 'api-node',
      'math': 'math-node',
      'condition': 'condition-node',
      'delay': 'delay-node',
      'combine': 'combine-node',
      'text': 'text-node'
    };
    return typeMap[nodeType] || '';
  };

  return (
    <div className={`vs-node ${getNodeClass()}`} style={baseStyle}>
      <div style={headerStyle}>{title}</div>
      {description ? <div style={descStyle}>{description}</div> : null}
      {children}
      {inputs.map((inp, idx) => (
        <Handle 
          key={inp.id} 
          type="target" 
          position={Position.Left} 
          id={`${id}-${inp.id}`} 
          style={{ 
            top: 28 + idx * 24,
            left: -6,
            zIndex: 10
          }} 
        />
      ))}
      {outputs.map((out, idx) => (
        <Handle 
          key={out.id} 
          type="source" 
          position={Position.Right} 
          id={`${id}-${id}-${out.id}`} 
          style={{ 
            top: 28 + idx * 24,
            right: -6,
            zIndex: 10
          }} 
        />
      ))}
    </div>
  );
};
