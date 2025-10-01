// httpNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const HttpNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');

  return (
    <NodeContainer title="HTTP" width={280} height={140} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-body` }]} outputs={[{ id: `${id}-response` }]} />
      <NodeFields
        fields={[
          { name: 'method', label: 'Method', value: method, type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'] },
          { name: 'url', label: 'URL', value: url, placeholder: 'https://...' },
        ]}
        onChange={(name, value) => {
          if (name === 'method') setMethod(value);
          if (name === 'url') setUrl(value);
        }}
      />
    </NodeContainer>
  );
}


