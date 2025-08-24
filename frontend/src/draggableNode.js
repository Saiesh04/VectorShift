export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="vs-card vs-palette-item"
      onDragStart={(event) => onDragStart(event, type)}
      draggable
      role="button"
      tabIndex={0}
      aria-label={`Drag ${label} node`}
    >
      <div className="vs-palette-icon">{icon || '🔹'}</div>
      <div className="vs-palette-label">{label}</div>
    </div>
  );
};
