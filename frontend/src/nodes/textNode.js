// textNode.js

import { useMemo, useState } from 'react';
import { NodeContainer, NodeFields, NodeHandles } from './nodeBase';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const variables = useMemo(() => {
    const matches = Array.from(currText.matchAll(/\{\{\s*([a-zA-Z_$][\w$]*)\s*\}\}/g));
    return matches.map((m, i) => ({ id: `${id}-var-${i}` }));
  }, [currText, id]);

  const size = useMemo(() => {
    const lines = currText.split(/\n/);
    const longest = Math.max(8, ...lines.map((l) => l.length));
    const width = Math.min(420, 18 * longest + 40);
    const height = Math.min(280, 24 * Math.max(3, lines.length) + 60);
    return { width, height };
  }, [currText]);

  return (
    <NodeContainer title="Text" width={size.width} height={size.height} nodeId={id}>
      <NodeHandles inputs={variables} outputs={[{ id: `${id}-output` }]} />
      <NodeFields
        fields={[{ name: 'text', label: 'Text', value: currText, placeholder: 'Enter text, use {{var}}' }]}
        onChange={(name, value) => {
          if (name === 'text') setCurrText(value);
        }}
      />
    </NodeContainer>
  );
}
