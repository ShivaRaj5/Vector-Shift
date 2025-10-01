// concatNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const ConcatNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ' ');

  return (
    <NodeContainer title="Concat" width={240} height={120} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-a` }, { id: `${id}-b` }]} outputs={[{ id: `${id}-out` }]} />
      <NodeFields
        fields={[{ name: 'sep', label: 'Separator', value: separator }]}
        onChange={(name, value) => setSeparator(value)}
      />
    </NodeContainer>
  );
}


