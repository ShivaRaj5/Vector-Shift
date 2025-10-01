// branchNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const BranchNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '{{value}} > 0');

  return (
    <NodeContainer title="Branch" width={260} height={120} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-in` }]} outputs={[{ id: `${id}-true` }, { id: `${id}-false` }]} />
      <NodeFields
        fields={[{ name: 'condition', label: 'Condition', value: condition, placeholder: 'e.g., {{x}} > 5' }]}
        onChange={(name, value) => setCondition(value)}
      />
    </NodeContainer>
  );
}


