#!/usr/bin/env node

import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const registryUrl = new URL('../assets/template-registry.json', import.meta.url);
const registry = JSON.parse(await fs.readFile(fileURLToPath(registryUrl), 'utf8'));

for (const template of registry.templates) {
  const fields = [
    ...(template.requiredItemFields || []).map(field => `${field}*`),
    ...(template.optionalItemFields || []),
  ];
  process.stdout.write(`${template.name}\t${template.status}\t${fields.join(', ')}\n`);
}
