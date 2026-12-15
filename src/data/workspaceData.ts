export type WorkspaceTab = 'clerking' | 'mnemonics' | 'study' | 'resources';

export interface ClerkingCase {
  id: string;
  patientLabel: string;
  rotation: string;
  chiefComplaint: string;
  historySummary: string;
  wardSummary: string;
  updatedAt: string;
}

export interface MnemonicItem {
  id: string;
  code: string;
  title: string;
  rotation: string;
  breakdown: string;
  bedsideTip: string;
}

export interface StudyTopic {
  id: string;
  rotation: string;
  title: string;
  highYieldPoints: string[];
  selfCheckPrompt: string;
}

export interface ResourceSheet {
  id: string;
  category: string;
  title: string;
  summary: string;
  checklist: string[];
}

export const INITIAL_CASES: ClerkingCase[] = [
  {
    id: 'case-101',
    patientLabel: '28F • Medical Ward B',
    rotation: 'Internal Medicine',
    chiefComplaint: 'Progressive exertional dyspnea and orthopnea for 5 days',
    historySummary:
      'Reports 2-pillow orthopnea, paroxysmal nocturnal dyspnea, and bilateral ankle swelling. No chest pain or recent upper respiratory infection.',
    wardSummary:
      'Suspected acute decompensated heart failure. Monitor fluid balance, daily weights, vitals, and pending chest X-ray / echo review.',
    updatedAt: 'Today, 09:40',
  },
  {
    id: 'case-102',
    patientLabel: '41M • Surgical Ward A',
    rotation: 'Surgery',
    chiefComplaint: 'Right iliac fossa pain migrating from umbilical region for 18 hours',
    historySummary:
      'Anorexia and two episodes of non-bilious vomiting. Pain worsened with movement and coughing; no urinary symptoms or altered bowel habit.',
    wardSummary:
      'Acute appendicitis workup. Keep nil by mouth, IV fluids started, surgical review pending.',
    updatedAt: 'Yesterday, 16:15',
  },
];

export const MNEMONICS: MnemonicItem[] = [
  {
    id: 'mn-socrates',
    code: 'SOCRATES',
    title: 'Pain & Symptom Characterization',
    rotation: 'All Rotations',
    breakdown:
      'Site • Onset • Character • Radiation • Associations • Time course • Exacerbating/relieving factors • Severity',
    bedsideTip:
      'Ask the patient to point with one finger for Site and describe the feeling in their own words before suggesting terms.',
  },
  {
    id: 'mn-abcde',
    code: 'ABCDE',
    title: 'Immediate Bedside & Acute Assessment',
    rotation: 'Emergency & Wards',
    breakdown:
      'Airway (with C-spine if trauma) • Breathing & oxygenation • Circulation & perfusion • Disability (GCS / pupils / glucose) • Exposure',
    bedsideTip:
      'Treat life-threatening findings in the step you find them before moving down the sequence.',
  },
  {
    id: 'mn-ample',
    code: 'AMPLE',
    title: 'Focused Acute & Pre-Procedure History',
    rotation: 'Surgery & Acute Care',
    breakdown:
      'Allergies • Medications • Past medical/surgical history • Last meal/oral intake • Events/environment leading to presentation',
    bedsideTip:
      'Always confirm drug allergies and last oral intake early when admission or intervention is likely.',
  },
  {
    id: 'mn-gcs',
    code: 'GCS (E-V-M)',
    title: 'Glasgow Coma Scale Quick Check',
    rotation: 'Medicine & Neurology',
    breakdown:
      'Eye opening (1–4) • Verbal response (1–5) • Motor response (1–6) — minimum 3, maximum 15',
    bedsideTip:
      'Document individual E, V, and M scores alongside the total so small changes are unmistakable on ward rounds.',
  },
];

export const STUDY_TOPICS: StudyTopic[] = [
  {
    id: 'st-med-1',
    rotation: 'Internal Medicine',
    title: 'Approach to Dyspnea & Volume Overload',
    highYieldPoints: [
      'Distinguish cardiac vs. pulmonary causes through orthopnea, PND, JVP, and basal crackles.',
      'Always check precipitating triggers (arrhythmia, infection, anemia, dietary excess, or missed meds).',
      'Connect bedside findings directly to your problem list and morning round presentation.',
    ],
    selfCheckPrompt:
      'If a patient has elevated JVP, bibasal crackles, and normal blood pressure, what are your top two differentials and immediate bedside checks?',
  },
  {
    id: 'st-surg-1',
    rotation: 'Surgery',
    title: 'Acute Abdomen & Pre-Op Readiness',
    highYieldPoints: [
      'Map pain onset, migration, guarding, and rebound tenderness carefully.',
      'Check hydration status, urine output, electrolytes, and allergies before theatre or procedures.',
      'Keep summaries crisp: key positives, key negatives, working diagnosis, and plan.',
    ],
    selfCheckPrompt:
      'What key history and bedside items do you verify before presenting an acute abdomen on surgical rounds?',
  },
];

export const RESOURCE_SHEETS: ResourceSheet[] = [
  {
    id: 'res-1',
    category: 'Ward Routine',
    title: 'Morning Ward Round Presentation Checklist',
    summary: 'Clean order for presenting a patient clearly in under 90 seconds.',
    checklist: [
      'State age, sex, ward/bed, day of admission, and working diagnosis.',
      'Give a concise overnight update (vitals, sleep, pain, new symptoms).',
      'Share key examination/investigation updates and end with your clear plan.',
    ],
  },
  {
    id: 'res-2',
    category: 'Clerking Quality',
    title: 'Complete Clerking Verification Pass',
    summary: 'Quick final pass before closing or sharing a patient clerking.',
    checklist: [
      'Biodata and presenting complain duration included.',
      'Relevant negatives documented alongside positive findings.',
      'Ward summary states the active plan clearly.',
    ],
  },
];
