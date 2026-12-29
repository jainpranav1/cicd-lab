import { elements } from "./graph-data.js";

const container = document.getElementById("causal-graph");

if (!(container instanceof HTMLElement)) {
  throw new Error("The #causal-graph container is missing");
}

const positions = () => ({
  c: { x: container.clientWidth * 0.13, y: container.clientHeight * 0.52 },
  b: { x: container.clientWidth * 0.34, y: container.clientHeight * 0.25 },
  x: { x: container.clientWidth * 0.51, y: container.clientHeight * 0.52 },
  a: { x: container.clientWidth * 0.69, y: container.clientHeight * 0.52 },
  y: { x: container.clientWidth * 0.88, y: container.clientHeight * 0.52 },
});

const graph = window.cytoscape({
  container,
  elements,
  layout: {
    name: "preset",
    positions: positions(),
    fit: true,
    padding: 28,
  },
  style: [
    {
      selector: "node",
      style: {
        label: "data(label)",
        width: 54,
        height: 54,
        "background-color": "#f0f3f6",
        "border-color": "#697586",
        "border-width": 2,
        color: "#202a35",
        "font-size": 17,
        "font-weight": 600,
        "text-valign": "center",
        "text-halign": "center",
      },
    },
    {
      selector: "edge",
      style: {
        width: 2,
        "line-color": "#667085",
        "target-arrow-color": "#667085",
        "target-arrow-shape": "triangle",
        "curve-style": "bezier",
      },
    },
  ],
  autoungrabify: true,
  autounselectify: true,
  boxSelectionEnabled: false,
  userPanningEnabled: false,
  userZoomingEnabled: false,
  panningEnabled: false,
  zoomingEnabled: false,
});

window.addEventListener("resize", () => {
  const updatedPositions = positions();

  graph.nodes().forEach((node) => {
    node.position(updatedPositions[node.id()]);
  });
  graph.fit(undefined, 28);
});
