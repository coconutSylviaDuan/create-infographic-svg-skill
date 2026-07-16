#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.dirname(scriptDir);
const cases = [
  ['smoke-test.dsl', '信息图生成流程', 'create-infographic-svg-list.svg'],
  ['smoke-test-timeline.dsl', '独立渲染验证', 'create-infographic-svg-timeline.svg'],
];

for (const [inputName, expectedTitle, outputName] of cases) {
  const output = path.join(os.tmpdir(), outputName);
  const result = spawnSync(
    process.execPath,
    [
      path.join(scriptDir, 'render-svg.mjs'),
      '--input',
      path.join(skillDir, 'assets', inputName),
      '--output',
      output,
    ],
    { encoding: 'utf8' },
  );

  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || `Renderer self-test failed: ${inputName}\n`);
    process.exit(result.status || 1);
  }

  const svg = fs.readFileSync(output, 'utf8');
  if (!svg.includes(expectedTitle) || !svg.includes('<svg')) {
    process.stderr.write(`Renderer self-test output is missing expected content: ${inputName}\n`);
    process.exit(1);
  }
  if (!svg.includes('<symbol') || !svg.includes('data:image/')) {
    process.stderr.write(`Renderer self-test did not embed local raster icons: ${inputName}\n`);
    process.exit(1);
  }
  if (!svg.includes('#F8FCFF') || !svg.includes('border-radius:8px')) {
    process.stderr.write(`Renderer self-test does not match review-preview defaults: ${inputName}\n`);
    process.exit(1);
  }

  process.stdout.write(`${output}\n`);
}
