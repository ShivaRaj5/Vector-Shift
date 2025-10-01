// outputNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <NodeContainer title="Output" width={240} height={120} nodeId={id}>
      <NodeHandles inputs={[{ id: `${id}-value` }]} />
      <NodeFields
        fields={[
          { name: 'name', label: 'Name', value: currName, placeholder: 'output_name' },
          { name: 'type', label: 'Type', value: outputType, type: 'select', options: ['Text', 'Image'] },
        ]}
        onChange={(name, value) => {
          if (name === 'name') setCurrName(value);
          if (name === 'type') setOutputType(value);
        }}
      />
    </NodeContainer>
  );
}
