// transformNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const TransformNode = ({ id, data }) => {
  const [script, setScript] = useState(data?.script || 'return input.toUpperCase();');

  return (
    <NodeContainer title="Transform" width={300} height={160} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-in` }]} outputs={[{ id: `${id}-out` }]} />
      <NodeFields
        fields={[{ name: 'script', label: 'JS Function Body', value: script, placeholder: 'return input;' }]}
        onChange={(name, value) => setScript(value)}
      />
    </NodeContainer>
  );
}


