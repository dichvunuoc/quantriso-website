export type EligibilityLevel = 'cao' | 'trung_binh' | 'thap';

export interface PatentQuestionOption {
  value: string;
  label: string;
}

export interface PatentQuestion {
  id: string;
  text: string;
  type: 'single' | 'text' | 'textarea';
  options?: PatentQuestionOption[];
  /** Skip when answer to another question doesn't match */
  showWhen?: { questionId: string; values: string[] };
}

export interface ApplicantInfo {
  applicantName: string;
  applicantType: string;
  contactEmail: string;
}

export interface PatentIntake {
  applicant: ApplicantInfo;
  invention: {
    technicalField: string;
    summary: string;
    problemSolved: string;
    differentiators: string;
  };
  priorArt: {
    knownSimilar: string;
    sources: string;
  };
  disclosure: {
    publiclyDisclosed: string;
    disclosureDate: string;
  };
  patentability: {
    industrialApplicability: string;
  };
  documents: {
    readiness: string;
  };
  filing: {
    scope: string;
    urgency: string;
  };
  answers: Record<string, string>;
  collectedAt: string;
}

export interface PatentabilityCriterion {
  score: string;
  analysis: string;
}

export interface PatentAnalysis {
  eligibilityScore: number;
  eligibilityLevel: EligibilityLevel;
  executiveSummary: string;
  patentability: {
    tinh_moi: PatentabilityCriterion;
    sang_kien: PatentabilityCriterion;
    ap_dung_cong_nghiep: PatentabilityCriterion;
  };
  risks: string[];
  documentChecklist: Array<{
    item: string;
    required: boolean;
    note: string;
  }>;
  draftReport: {
    titleSuggestion: string;
    abstractDraft: string;
    claimsOutline: string[];
    descriptionOutline: string[];
    nextSteps: string[];
  };
}

export interface PatentScoringResult {
  overallScore: number;
  eligibilityLevel: EligibilityLevel;
  flags: string[];
}

export interface PatentRecord {
  id: string;
  createdAt: string;
  applicantInfo: ApplicantInfo;
  intake: PatentIntake;
  scoring: PatentScoringResult;
  analysis: PatentAnalysis;
}

export interface AnalyzePatentResponse {
  patentId: string;
  scoring: PatentScoringResult;
  analysis: PatentAnalysis;
}
