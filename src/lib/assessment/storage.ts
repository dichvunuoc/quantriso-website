import { promises as fs } from 'fs';
import path from 'path';
import type { AssessmentRecord } from './types';

const LEADS_DIR = path.join(process.cwd(), 'data', 'leads', 'assessments');

async function ensureDir() {
  await fs.mkdir(LEADS_DIR, { recursive: true });
}

export async function saveAssessment(record: AssessmentRecord): Promise<void> {
  await ensureDir();
  const filePath = path.join(LEADS_DIR, `${record.id}.json`);
  await fs.writeFile(filePath, JSON.stringify(record, null, 2), 'utf-8');
}

export async function getAssessment(id: string): Promise<AssessmentRecord | null> {
  try {
    const filePath = path.join(LEADS_DIR, `${id}.json`);
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as AssessmentRecord;
  } catch {
    return null;
  }
}

export async function updateAssessmentEmail(
  id: string,
  email: string,
  contactName?: string
): Promise<AssessmentRecord | null> {
  const record = await getAssessment(id);
  if (!record) return null;

  record.email = email;
  record.contactName = contactName;
  record.emailSentAt = new Date().toISOString();
  await saveAssessment(record);
  return record;
}
