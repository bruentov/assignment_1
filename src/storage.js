import fs from 'node:fs/promises';
import path from 'node:path';

const FILE_PATH = path.resolve('data/events.json');

export async function readAll() {
  try {
    const content = await fs.readFile(FILE_PATH, 'utf8');
    const data = JSON.parse(content);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
      await writeAll([]);
      return [];
    }
    throw err;
  }
}

export async function writeAll(items) {
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(items, null, 2), 'utf8');
}
