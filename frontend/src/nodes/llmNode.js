// llmNode.js

import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const LLMNode = ({ id, data }) => {
  return (
    <NodeContainer title="LLM" width={260} height={140} nodeId={id}>
      <NodeHandles
        inputs={[{ id: `${id}-system` }, { id: `${id}-prompt` }]}
        outputs={[{ id: `${id}-response` }]}
      />
      <NodeFields
        fields={[
          { name: 'model', label: 'Model', value: data?.model || 'gpt-4o' },
          { name: 'temperature', label: 'Temperature', value: data?.temperature ?? '0.7', inputType: 'number' },
        ]}
        onChange={() => {}}
      />
    </NodeContainer>
  );
}
