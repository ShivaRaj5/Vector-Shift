// mathNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const [constant, setConstant] = useState(data?.constant ?? '1');

  return (
    <NodeContainer title="Math" width={240} height={130} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-in` }]} outputs={[{ id: `${id}-out` }]} />
      <NodeFields
        fields={[
          { name: 'operation', label: 'Operation', value: operation, type: 'select', options: ['add', 'subtract', 'multiply', 'divide'] },
          { name: 'constant', label: 'Constant', value: constant, inputType: 'number' },
        ]}
        onChange={(name, value) => {
          if (name === 'operation') setOperation(value);
          if (name === 'constant') setConstant(value);
        }}
      />
    </NodeContainer>
  );
}


