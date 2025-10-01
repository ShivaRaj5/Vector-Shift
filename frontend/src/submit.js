// submit.js

import { useCallback } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
    const { nodes, edges } = useStore((s) => ({ nodes: s.nodes, edges: s.edges }), shallow);

    const handleSubmit = useCallback(async () => {
        try {
            const res = await fetch('http://127.0.0.1:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges })
            });
            const data = await res.json();
            alert(`Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes' : 'No'}`);
        } catch (e) {
            alert('Failed to submit pipeline. Ensure backend is running.');
        }
    }, [nodes, edges]);

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px'}}>
            <button type="button" onClick={handleSubmit}>Submit</button>
        </div>
    );
}
