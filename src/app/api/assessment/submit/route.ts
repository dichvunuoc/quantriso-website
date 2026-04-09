import { NextResponse } from 'next/server';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { analyzeAssessment } from '@/lib/assessment/aiAnalysis';
import { calculateScores } from '@/lib/assessment/scoring';
import { saveAssessment } from '@/lib/assessment/storage';
import type { AssessmentRecord } from '@/lib/assessment/types';
import { ASSESSMENT_QUESTIONS } from '@/data/assessmentQuestions';

const SubmitSchema = z.object({
  companyInfo: z.object({
    companyName: z.string().min(1, 'Vui lòng nhập tên công ty'),
    industry: z.string().min(1, 'Vui lòng chọn ngành'),
    employeeCount: z.string().min(1),
    revenue: z.string().min(1),
    painPoints: z.string().optional().default(''),
  }),
  answers: z.record(z.string(), z.string()),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SubmitSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ' },
        { status: 400 }
      );
    }

    const { companyInfo, answers } = parsed.data;

    const missingQuestions = ASSESSMENT_QUESTIONS.filter((q) => !answers[q.id]);
    if (missingQuestions.length > 0) {
      return NextResponse.json(
        { error: `Vui lòng trả lời đủ câu hỏi (còn thiếu ${missingQuestions.length} câu)` },
        { status: 400 }
      );
    }

    const scoring = calculateScores(answers, companyInfo.industry);
    const analysis = await analyzeAssessment(companyInfo, answers, scoring);

    const id = uuidv4();
    const record: AssessmentRecord = {
      id,
      createdAt: new Date().toISOString(),
      companyInfo,
      answers,
      scoring,
      analysis,
    };

    await saveAssessment(record);

    return NextResponse.json({
      assessmentId: id,
      scoring,
      analysis,
    });
  } catch (error) {
    console.error('Assessment submit error:', error);
    return NextResponse.json(
      { error: 'Lỗi hệ thống khi xử lý đánh giá.' },
      { status: 500 }
    );
  }
}
