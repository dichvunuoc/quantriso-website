import { promises as fs } from 'fs';
import path from 'path';
import type { OnboardingSession } from './types';

const LEADS_DIR = path.join(process.cwd(), 'data', 'leads', 'onboarding');

async function ensureDir() {
  await fs.mkdir(LEADS_DIR, { recursive: true });
}

export async function saveSession(record: OnboardingSession): Promise<void> {
  await ensureDir();
  const filePath = path.join(LEADS_DIR, `${record.id}.json`);
  await fs.writeFile(filePath, JSON.stringify(record, null, 2), 'utf-8');
}

export async function getSession(id: string): Promise<OnboardingSession | null> {
  try {
    const filePath = path.join(LEADS_DIR, `${id}.json`);
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as OnboardingSession;
  } catch {
    return null;
  }
}
