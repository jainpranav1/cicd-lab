import assert from 'node:assert/strict';
import type { Server } from 'http';
import { after, before, test } from 'node:test';
import cytoscape from 'cytoscape';
import { elements } from '../public/graph-data.js';
import app from '../src/app.js';

let server: Server;
let baseUrl: string;

before(async () => {
  await new Promise<void>((resolve, reject) => {
    server = app.listen(0, '127.0.0.1', (error?: Error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });

  const address = server.address();

  if (!address || typeof address === 'string') {
    throw new Error('Could not determine the test server port');
  }

  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(() => {
  server.close();
});

test('GET /api/health returns a healthy response', async () => {
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: 'ok',
  });
});

test('graph data contains the specified nodes and directed edges', () => {
  const graph = cytoscape({
    elements,
    headless: true,
    layout: { name: 'preset' },
  });

  try {
    assert.deepEqual(
      graph.nodes().map((node) => node.id()).sort(),
      ['a', 'b', 'c', 'x', 'y'],
    );
    assert.deepEqual(
      graph
        .edges()
        .map((edge) => ({
          source: edge.data('source'),
          target: edge.data('target'),
        }))
        .sort((left, right) =>
          `${left.source}-${left.target}`.localeCompare(
            `${right.source}-${right.target}`,
          ),
        ),
      [
        { source: 'a', target: 'y' },
        { source: 'b', target: 'x' },
        { source: 'c', target: 'b' },
        { source: 'c', target: 'y' },
        { source: 'x', target: 'a' },
      ],
    );
  } finally {
    graph.destroy();
  }
});
