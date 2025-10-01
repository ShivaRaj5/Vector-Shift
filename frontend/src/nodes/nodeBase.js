// nodeBase.js

import { Handle, Position } from 'reactflow';
import { useMemo } from 'react';
import { useStore } from '../store';

export function NodeContainer({ title, children, width = 220, height = 100, nodeId }) {
  const removeNode = useStore((state) => state.removeNode);
  
  const style = useMemo(() => ({
    width,
    minHeight: height,
    border: '1px solid #1C2536',
    borderRadius: '10px',
    background: '#0f172a',
    color: '#e5e7eb',
    boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
    padding: '12px 22px',
    boxSizing: 'border-box',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    overflow: 'visible'
  }), [width, height]);

  const headerStyle = {
    fontSize: '13px',
    fontWeight: 600,
    letterSpacing: '0.04em',
    color: '#93c5fd',
    display: 'block',
    paddingRight: '10px'
  };

  const deleteButtonStyle = {
    background: 'transparent',
    border: 'none',
    color: '#ef4444',
    cursor: 'pointer',
    fontSize: '14px',
    padding: 0,
    borderRadius: '4px',
    lineHeight: 1,
    transition: 'background-color 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    position: 'absolute',
    top: '12px',
    right: '18px'
  };

  return (
    <div style={style}>
      {title ? (
        <div style={headerStyle}>
          <span>{title}</span>
          <button
            style={deleteButtonStyle}
            onClick={(e) => {
              e.stopPropagation();
              removeNode(nodeId);
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = 'transparent'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            title="Delete node"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block' }}>
              <path d="M3 6h18"/>
              <path d="M8 6v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            </svg>
          </button>
        </div>
      ) : null}
      <div>{children}</div>
    </div>
  );
}

export function NodeFields({ fields = [], onChange }) {
  const wrapper = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '6px'
  };

  const labelStyle = {
    fontSize: '11px',
    color: '#94a3b8',
    marginBottom: '2px',
    display: 'block'
  };

  const inputStyle = {
    width: '100%',
    padding: '6px 8px',
    borderRadius: '6px',
    border: '1px solid #334155',
    background: '#0b1220',
    color: '#e5e7eb',
    boxSizing: 'border-box'
  };

  return (
    <div style={wrapper}>
      {fields.map((f) => (
        <div key={f.name}>
          <label style={labelStyle}>{f.label}</label>
          {f.type === 'select' ? (
            <select
              value={f.value}
              onChange={(e) => onChange(f.name, e.target.value)}
              style={inputStyle}
            >
              {f.options?.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={f.inputType || 'text'}
              value={f.value}
              onChange={(e) => onChange(f.name, e.target.value)}
              placeholder={f.placeholder}
              style={inputStyle}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function NodeHandles({ inputs = [], outputs = [] }) {
  return (
    <>
      {inputs.map((h, idx) => (
        <Handle
          key={`in-${h.id}`}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ top: `${(idx + 1) * (100 / (inputs.length + 1))}%` }}
        />
      ))}
      {outputs.map((h, idx) => (
        <Handle
          key={`out-${h.id}`}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ top: `${(idx + 1) * (100 / (outputs.length + 1))}%` }}
        />
      ))}
    </>
  );
}


