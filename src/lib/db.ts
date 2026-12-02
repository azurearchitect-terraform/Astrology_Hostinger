import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), 'data');

export function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readDb<T>(file: string, defaultValue: T): T {
  ensureDataDir();
  const full = path.join(DATA_DIR, file);
  if (!fs.existsSync(full)) {
    return defaultValue;
  }
  try {
    const raw = fs.readFileSync(full, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

export function writeDb<T>(file: string, value: T): void {
  ensureDataDir();
  const full = path.join(DATA_DIR, file);
  fs.writeFileSync(full, JSON.stringify(value, null, 2), 'utf8');
}
