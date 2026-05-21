import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  renderToBuffer,
} from '@react-pdf/renderer';
import type { AssessmentRecord } from './types';

Font.register({
  family: 'Roboto',
  fonts: [
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
      fontWeight: 300,
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf',
      fontWeight: 400,
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf',
      fontWeight: 500,
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf',
      fontWeight: 700,
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Roboto',
    fontSize: 10,
    color: '#1a1a2e',
  },
  header: {
    marginBottom: 24,
    borderBottom: '2 solid #2563eb',
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: '#2563eb',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1e40af',
    marginBottom: 8,
    borderBottom: '1 solid #e2e8f0',
    paddingBottom: 4,
  },
  scoreBox: {
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: 700,
    color: '#2563eb',
  },
  maturityBadge: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '6 12',
    borderRadius: 4,
    fontSize: 11,
    fontWeight: 500,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottom: '1 solid #f1f5f9',
  },
  label: {
    fontWeight: 500,
  },
  value: {
    color: '#475569',
  },
  bullet: {
    marginLeft: 12,
    marginBottom: 4,
    color: '#475569',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    borderTop: '1 solid #e2e8f0',
    paddingTop: 8,
    fontSize: 8,
    color: '#94a3b8',
    textAlign: 'center',
  },
  roadmapItem: {
    marginBottom: 10,
    padding: 8,
    backgroundColor: '#f8fafc',
    borderRadius: 4,
  },
  roadmapMonth: {
    fontWeight: 700,
    color: '#2563eb',
    marginBottom: 2,
  },
});

interface AssessmentReportProps {
  record: AssessmentRecord;
}

export function AssessmentReportPDF({ record }: AssessmentReportProps) {
  const { companyInfo, scoring, analysis, createdAt } = record;
  const date = new Date(createdAt).toLocaleDateString('vi-VN');

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Báo cáo Năng lực Công nghệ</Text>
          <Text style={styles.subtitle}>
            {companyInfo.companyName} — {date}
          </Text>
          <Text style={styles.subtitle}>
            Ngành: {companyInfo.industry} | Quy mô: {companyInfo.employeeCount}
          </Text>
        </View>

        <View style={styles.scoreBox}>
          <View>
            <Text style={styles.scoreNumber}>{scoring.overallScore}</Text>
            <Text style={{ color: '#64748b' }}>/100 điểm</Text>
          </View>
          <View>
            <Text style={styles.maturityBadge}>
              Level {scoring.maturity.level} — {scoring.maturity.label}
            </Text>
            <Text style={{ marginTop: 6, color: '#64748b', fontSize: 9 }}>
              Benchmark ngành: {scoring.benchmark.industryAverage} (
              {scoring.benchmark.delta >= 0 ? '+' : ''}
              {scoring.benchmark.delta})
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tóm tắt điều hành</Text>
          <Text style={{ lineHeight: 1.5, color: '#475569' }}>
            {analysis.executiveSummary}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Điểm theo nhóm</Text>
          {scoring.categoryScores.map((cs) => (
            <View key={cs.category} style={styles.row}>
              <Text style={styles.label}>{cs.label}</Text>
              <Text style={styles.value}>{cs.score}/100</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3 điểm yếu chính</Text>
          {analysis.topWeaknesses.map((w, i) => (
            <Text key={i} style={styles.bullet}>
              • {w.area}: {w.description} — {w.impact}
            </Text>
          ))}
        </View>

        <Text style={styles.footer}>
          QUANTRISO — Giải pháp số hóa & AI cho doanh nghiệp | quantriso.com | Liên hệ: /contact
        </Text>
      </Page>

      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Roadmap cải thiện 6 tháng</Text>
          {analysis.roadmap6Months.map((item, i) => (
            <View key={i} style={styles.roadmapItem}>
              <Text style={styles.roadmapMonth}>
                {item.month} — {item.phase}
              </Text>
              {item.actions.map((action, j) => (
                <Text key={j} style={styles.bullet}>
                  • {action}
                </Text>
              ))}
              <Text style={{ marginTop: 4, fontSize: 9, color: '#64748b' }}>
                Kết quả kỳ vọng: {item.expectedOutcome}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Đề xuất công cụ</Text>
          {analysis.toolRecommendations.map((tool, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.label}>
                {tool.name} ({tool.category})
              </Text>
              <Text style={{ fontSize: 8, color: tool.priority === 'high' ? '#dc2626' : '#64748b' }}>
                {tool.priority}
              </Text>
            </View>
          ))}
          {analysis.toolRecommendations.map((tool, i) => (
            <Text key={`r-${i}`} style={{ ...styles.bullet, fontSize: 9 }}>
              {tool.name}: {tool.reason}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Đề xuất dịch vụ QUANTRISO</Text>
          {analysis.qtsServiceSuggestions.map((s, i) => (
            <Text key={i} style={styles.bullet}>
              • {s.service}: {s.reason}
            </Text>
          ))}
        </View>

        <Text style={styles.footer}>
          Báo cáo được tạo tự động bởi AI Assessment — QUANTRISO
        </Text>
      </Page>
    </Document>
  );
}

export async function generateAssessmentPdf(record: AssessmentRecord): Promise<Buffer> {
  const buffer = await renderToBuffer(<AssessmentReportPDF record={record} />);
  return Buffer.from(buffer);
}
