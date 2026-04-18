'use strict';
// Shell-free startup for distroless container.
// Replaces: sh -c "npx prisma db push && npx prisma db seed && node dist/index.js"
const { execFileSync } = require('child_process');
const path = require('path');

function run(args) {
  execFileSync(process.execPath, args, { stdio: 'inherit', env: process.env });
}

// Apply database schema
run([
  path.join(__dirname, 'node_modules/prisma/build/index.js'),
  'db', 'push', '--accept-data-loss',
]);

// Seed via tsx directly — no shell invocation required
run([
  path.join(__dirname, 'node_modules/tsx/dist/cli.mjs'),
  path.join(__dirname, 'prisma/seed.ts'),
]);

// Start the API server
require('./dist/index.js');
