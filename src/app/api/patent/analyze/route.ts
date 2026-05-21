import { NextResponse } from 'next/server';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { analyzePatent } from '@/lib/patent/aiAnalysis';
import { buildPatentIntake } from '@/lib/patent/intake';
import { calculatePatentScore } from '@/lib/patent/scoring';
import { savePatent } from '@/lib/patent/storage';
import type { PatentRecord } from '@/lib/patent/types';
import { getVisibleQuestions } from '@/data/patentQuestions';

const AnalyzeSchema = z.object({
  applicantInfo: z.object({
    applicantName: z.string().min(1, 'Vui lòng nhập tên người nộp đơn'),
    applicantType: z.string().min(1),
    contactEmail: z.union([z.string().email(), z.literal('')]).default(''),
  }),
  answers: z.record(z.string(), z.string()),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = AnalyzeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ' },
        { status: 400 }
      );
    }

    const { applicantInfo, answers } = parsed.data;

    const visible = getVisibleQuestions(answers);
    const missing = visible.filter((q) => !answers[q.id]?.trim());
    if (missing.length > 0) {
      return NextResponse.json(
        {
          error: `Vui lòng trả lời đủ câu hỏi (còn thiếu ${missing.length} câu)`,
        },
        { status: 400 }
      );
    }

    const intake = buildPatentIntake(
      {
        ...applicantInfo,
        applicantName:
          answers.applicant_name?.trim() || applicantInfo.applicantName,
        applicantType:
          answers.applicant_type || applicantInfo.applicantType,
      },
      answers
    );

    const scoring = calculatePatentScore(intake);
    const analysis = await analyzePatent(intake, scoring);

    const id = uuidv4();
    const record: PatentRecord = {
      id,
      createdAt: new Date().toISOString(),
      applicantInfo: intake.applicant,
      intake,
      scoring,
      analysis,
    };

    await savePatent(record);

    return NextResponse.json({
      patentId: id,
      scoring,
      analysis,
    });
  } catch (error) {
    console.error('Patent analyze error:', error);
    return NextResponse.json(
      { error: 'Đã có lỗi khi phân tích hồ sơ patent.' },
      { status: 500 }
    );
  }
}
