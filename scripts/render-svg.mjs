#!/usr/bin/env node

import fs from 'node:fs/promises';
import path from 'node:path';
import rendererRuntime from './runtime/renderer.bundle.cjs';

const { renderDslToSvg } = rendererRuntime;

const args = parseArgs(process.argv.slice(2));
if (!args.input) fail('Missing required argument: --input <file>');

const inputPath = path.resolve(args.input);
const outputPath = path.resolve(args.output || replaceExtension(inputPath, '.svg'));
const width = parseDimension(args.width, 760, '--width');
const height = args.height === undefined ? undefined : parseDimension(args.height, undefined, '--height');
const padding = parseNumber(args.padding, 8, '--padding', 0, 128);
const theme = args.theme || 'preview';
const background = args.background;

if (!['preview', 'light', 'dark', 'hand-drawn', 'lingxi-light'].includes(theme)) {
  fail(`Unsupported theme: ${theme}`);
}

try {
  const dsl = (await fs.readFile(inputPath, 'utf8')).replace(/^\uFEFF/, '').trim();
  validateDsl(dsl);
  const svg = await renderDslToSvg(dsl, { width, height, padding, theme, background });
  validateSvg(svg);
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${svg.trim()}\n`, 'utf8');
  process.stdout.write(`${outputPath}\n`);
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}

function parseArgs(argv) {
  const result = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) fail(`Unexpected argument: ${token}`);
    const key = token.slice(2);
    const value = argv[i + 1];
    if (!value || value.startsWith('--')) fail(`Missing value for ${token}`);
    result[key] = value;
    i += 1;
  }
  return result;
}

function replaceExtension(file, extension) {
  const parsed = path.parse(file);
  return path.join(parsed.dir, `${parsed.name}${extension}`);
}

function parseDimension(raw, fallback, name) {
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 160 || value > 4000) {
    fail(`${name} must be a number between 160 and 4000`);
  }
  return value;
}

function parseNumber(raw, fallback, name, min, max) {
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < min || value > max) {
    fail(`${name} must be a number between ${min} and ${max}`);
  }
  return value;
}

function validateDsl(dsl) {
  if (!dsl) throw new Error('DSL input is empty');
  if (!/^infographic\s+[a-z0-9-]+(?:\r?\n|$)/.test(dsl)) {
    throw new Error('DSL must start with: infographic <template-name>');
  }
  if (!/^\s*data\s*$/m.test(dsl)) throw new Error('DSL is missing the data block');
  if (!/^\s{2}title\s+\S+/m.test(dsl)) throw new Error('DSL is missing data.title');
  if (!/^\s{2}(items|lists|sequences|compares|values|nodes|root)\s*$/m.test(dsl)) {
    throw new Error('DSL is missing a supported data collection (items, lists, sequences, compares, values, nodes, or root)');
  }
}

function validateSvg(svg) {
  if (typeof svg !== 'string' || svg.trim().length < 200) {
    throw new Error('Renderer returned an empty or unexpectedly small SVG');
  }
  const normalized = svg.trimStart().replace(/^<\?xml[^>]*>\s*/i, '');
  if (!normalized.startsWith('<svg')) throw new Error('Renderer did not return an SVG document');
  for (const invalid of ['NaN', 'undefined', '[object Object]', '{{', '}}']) {
    if (svg.includes(invalid)) throw new Error(`SVG contains invalid token: ${invalid}`);
  }
  if (/\b(?:href|src)=["']https?:\/\//i.test(svg)) {
    throw new Error('SVG contains a remote resource URL');
  }
  const ids = new Set(Array.from(svg.matchAll(/\bid=["']([^"']+)["']/gi), match => match[1]));
  const referenced = Array.from(
    svg.matchAll(/<use\b[^>]*\b(?:href|xlink:href)=["']#([^"']+)["']/gi),
    match => match[1],
  );
  const missing = [...new Set(referenced.filter(id => !ids.has(id)))];
  if (missing.length) {
    throw new Error(`SVG contains unresolved local icon references: ${missing.join(', ')}`);
  }
}

function fail(message) {
  process.stderr.write(`[create-infographic-svg] ${message}\n`);
  process.exit(1);
}
