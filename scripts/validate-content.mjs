import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();

async function readJson(file) {
  return JSON.parse(await fs.readFile(path.join(root, 'src/data', file), 'utf8'));
}

const lessons = await readJson('lessons.json');
const tracks = await readJson('tracks.json');
const labs = await readJson('labs.json');
const glossary = await readJson('glossary.json');

const errors = [];

// Check unique IDs
const ids = lessons.map((l) => l.id);
if (new Set(ids).size !== ids.length) errors.push('Duplicate lesson IDs');

// Check tracks reference existing lessons
const lessonIds = new Set(ids);
for (const track of tracks) {
  for (const id of track.lessonIds) {
    if (!lessonIds.has(id)) errors.push(`Track ${track.slug} references missing lesson ${id}`);
  }
}

// Check lesson slugs are URL-safe
for (const l of lessons) {
  if (!/^[a-z0-9-]+$/.test(l.slug)) errors.push(`Lesson ${l.id} has invalid slug ${l.slug}`);
}

// Check required fields
for (const l of lessons) {
  for (const field of ['id', 'slug', 'title', 'level', 'estimatedMinutes']) {
    if (l[field] === undefined || l[field] === '') errors.push(`Lesson ${l.id} missing field ${field}`);
  }
}

// Check labs have directories in public/labs
for (const lab of labs) {
  const dir = path.join(root, 'public/labs', lab.slug);
  try {
    await fs.access(dir);
  } catch {
    errors.push(`Lab directory missing: public/labs/${lab.slug}`);
  }
}

// Check glossary unique terms
const terms = glossary.map((g) => g.term);
if (new Set(terms).size !== terms.length) errors.push('Duplicate glossary terms');

if (errors.length > 0) {
  console.error('Content validation failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Content validation passed: ${lessons.length} lessons, ${tracks.length} tracks, ${labs.length} labs, ${glossary.length} terms.`);
