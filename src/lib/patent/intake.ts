import type { ApplicantInfo, PatentIntake } from './types';

export function buildPatentIntake(
  applicantInfo: ApplicantInfo,
  answers: Record<string, string>
): PatentIntake {
  return {
    applicant: applicantInfo,
    invention: {
      technicalField: answers.technical_field ?? '',
      summary: answers.invention_summary ?? '',
      problemSolved: answers.problem_solved ?? '',
      differentiators: answers.differentiators ?? '',
    },
    priorArt: {
      knownSimilar: answers.prior_art_known ?? '',
      sources: answers.prior_art_sources ?? '',
    },
    disclosure: {
      publiclyDisclosed: answers.public_disclosure ?? '',
      disclosureDate: answers.disclosure_date ?? '',
    },
    patentability: {
      industrialApplicability: answers.industrial_applicability ?? '',
    },
    documents: {
      readiness: answers.documents_ready ?? '',
    },
    filing: {
      scope: answers.filing_scope ?? '',
      urgency: answers.filing_urgency ?? '',
    },
    answers,
    collectedAt: new Date().toISOString(),
  };
}
