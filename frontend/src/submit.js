// submit.js

import { useCallback, useState } from 'react';
import { useStore } from './store';

const API_BASE = 'http://localhost:8000';

export const SubmitButton = () => {
    const nodes = useStore(s => s.nodes);
    const edges = useStore(s => s.edges);
    const [result, setResult] = useState(null);

    const onSubmit = useCallback(async () => {
        try {
            const payload = {
                nodes: nodes.map(n => ({ id: n.id, type: n.type, data: n.data })),
                edges: edges.map(e => ({ id: e.id, source: e.source, sourceHandle: e.sourceHandle, target: e.target, targetHandle: e.targetHandle })),
            };
            const res = await fetch(`${API_BASE}/pipelines/parse`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);
            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            setResult({ error: 'Failed to submit pipeline. Ensure backend is running on http://localhost:8000' });
        }
    }, [nodes, edges]);

    return (
        <>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <button type="button" onClick={onSubmit}>Submit</button>
            </div>
            {result ? (
                <ResultModal result={result} onClose={() => setResult(null)} />
            ) : null}
        </>
    );
}

const ResultModal = ({ result, onClose }) => {
    const isError = !!result.error;
    const numNodes = result.num_nodes ?? 0;
    const numEdges = result.num_edges ?? 0;
    const isDag = !!result.is_dag;
    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
            display: 'grid', placeItems: 'center', zIndex: 1000,
        }}>
            <div style={{
                width: 380, maxWidth: '92vw', border: '1px solid var(--border)',
                borderRadius: 14, background: 'var(--card)', color: 'var(--text)',
                boxShadow: 'var(--shadow)', padding: 18, display: 'grid', gap: 12,
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 800, letterSpacing: 0.5 }}>
                        {isError ? 'Submission Failed' : 'Pipeline Summary'}
                    </div>
                    <button onClick={onClose} style={{ padding: '6px 10px' }}>Close</button>
                </div>
                {isError ? (
                    <div style={{ fontSize: 14, color: 'var(--muted)' }}>{result.error}</div>
                ) : (
                    <div style={{ display: 'grid', gap: 10 }}>
                        <StatRow label="Nodes" value={numNodes} />
                        <StatRow label="Edges" value={numEdges} />
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ color: 'var(--muted)', fontSize: 12 }}>Is DAG</div>
                            <span style={{
                                padding: '6px 10px', borderRadius: 999,
                                border: '1px solid var(--border)',
                                background: isDag ? 'rgba(34,197,94,.15)' : 'rgba(239,68,68,.15)',
                                color: isDag ? '#22c55e' : '#ef4444',
                                fontWeight: 600,
                            }}>{isDag ? 'Yes' : 'No'}</span>
                        </div>
                    </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button onClick={onClose}>OK</button>
                </div>
            </div>
        </div>
    );
}

const StatRow = ({ label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'var(--muted)', fontSize: 12 }}>{label}</div>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{value}</div>
    </div>
);
