// inputNode.js

import { useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  return (
    <NodeContainer title="Input" width={240} height={120} nodeId={id}>
      <NodeFields
        fields={[
          { name: 'name', label: 'Name', value: currName, placeholder: 'input_name' },
          { name: 'type', label: 'Type', value: inputType, type: 'select', options: ['Text', 'File'] },
        ]}
        onChange={(name, value) => {
          if (name === 'name') setCurrName(value);
          if (name === 'type') setInputType(value);
        }}
      />
      <NodeHandles outputs={[{ id: `${id}-value` }]} />
    </NodeContainer>
  );
}
