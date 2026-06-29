import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = process.env.ACCESS_STORE_FILE || path.join(process.cwd(), 'data', 'access.json');

let loaded = false;
let granted = new Set<string>();

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const arr: string[] = JSON.parse(raw);
    granted = new Set(arr);
  } catch {
    granted = new Set();
  }
}

async function save() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(Array.from(granted), null, 2), 'utf-8');
}

export async function grantAccess(tgId: string): Promise<void> {
  await load();
  granted.add(tgId);
  await save();
}

export async function revokeAccess(tgId: string): Promise<void> {
  await load();
  granted.delete(tgId);
  await save();
}

export async function hasAccess(tgId: string | number): Promise<boolean> {
  await load();
  return granted.has(String(tgId));
}

export async function getAllAccess(): Promise<string[]> {
  await load();
  return Array.from(granted);
}
