import express from "express";
import { fileURLToPath } from "node:url";

const app = express();
const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
const cytoscapeDirectory = fileURLToPath(
  new URL("../node_modules/cytoscape/dist/", import.meta.url),
);

app.get("/", (_request, response) => {
  response.sendFile(fileURLToPath(new URL("../public/index.html", import.meta.url)));
});

app.use("/vendor/cytoscape", express.static(cytoscapeDirectory));
app.use(express.static(publicDirectory));

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
  });
});

app.get("/api/version", (_request, response) => {
  response.json({
    version: process.env.APP_VERSION ?? "development",
  });
});

export default app;
