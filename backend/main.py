from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from typing import List, Dict, Any, Set

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"]
    ,
    allow_headers=["*"]
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

class RFNode(BaseModel):
    id: str
    type: str | None = None
    data: Dict[str, Any] | None = None
    position: Dict[str, float] | None = None


class RFEdge(BaseModel):
    id: str | None = None
    source: str
    target: str
    sourceHandle: str | None = None
    targetHandle: str | None = None


class PipelinePayload(BaseModel):
    nodes: List[RFNode]
    edges: List[RFEdge]


@app.post('/pipelines/parse')
def parse_pipeline(payload: PipelinePayload):
    nodes = payload.nodes
    edges = payload.edges

    num_nodes = len(nodes)
    num_edges = len(edges)

    # Build adjacency list for DAG check
    adjacency: Dict[str, List[str]] = {}
    indegree: Dict[str, int] = {}
    node_ids: Set[str] = set(n.id for n in nodes)

    for node in node_ids:
        adjacency[node] = []
        indegree[node] = 0

    for e in edges:
        if e.source in node_ids and e.target in node_ids:
            adjacency[e.source].append(e.target)
            indegree[e.target] += 1

    # Kahn's algorithm
    queue = [n for n in indegree if indegree[n] == 0]
    visited = 0
    while queue:
        current = queue.pop(0)
        visited += 1
        for neighbor in adjacency[current]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = visited == len(node_ids)

    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}
