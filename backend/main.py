from typing import List, Dict, Any
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Edge(BaseModel):
    id: str | None = None
    source: str
    sourceHandle: str | None = None
    target: str
    targetHandle: str | None = None

class Node(BaseModel):
    id: str
    type: str | None = None
    data: Dict[str, Any] | None = None

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    adj: Dict[str, list[str]] = {n.id: [] for n in nodes}
    indeg: Dict[str, int] = {n.id: 0 for n in nodes}
    for e in edges:
        if e.source in adj and e.target in indeg:
            adj[e.source].append(e.target)
            indeg[e.target] += 1
    queue = [nid for nid, d in indeg.items() if d == 0]
    visited = 0
    while queue:
        cur = queue.pop(0)
        visited += 1
        for nei in adj.get(cur, []):
          indeg[nei] -= 1
          if indeg[nei] == 0:
            queue.append(nei)
    return visited == len(nodes)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag = is_dag(pipeline.nodes, pipeline.edges)
    return {'num_nodes': num_nodes, 'num_edges': num_edges, 'is_dag': dag}
