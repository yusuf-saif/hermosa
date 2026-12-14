export interface MnemonicGuide {
  id: string;
  name: string;
  subtitle: string;
  interactiveGcs?: boolean;
  items: { key: string; label: string; detail: string; group?: string }[];
}

export const MNEMONIC_GUIDES: MnemonicGuide[] = [
  {
    id: 'socrates',
    name: 'SOCRATES',
    subtitle: 'Pain History',
    items: [
      { key: 'S', label: 'Site', detail: 'Where is the pain?' },
      { key: 'O', label: 'Onset', detail: 'When did it start? Sudden or gradual?' },
      { key: 'C', label: 'Character', detail: 'Sharp, dull, aching, throbbing, burning?' },
      { key: 'R', label: 'Radiation', detail: 'Does it spread anywhere?' },
      { key: 'A', label: 'Alleviating / Aggravating', detail: 'What makes it better or worse?' },
      { key: 'T', label: 'Timing', detail: 'How long does it last? Constant or intermittent?' },
      { key: 'E', label: 'Exacerbation', detail: 'Is it getting worse over time?' },
      { key: 'S', label: 'Severity', detail: 'Scale of 1–10?' },
    ],
  },
  {
    id: 'ample',
    name: 'AMPLE',
    subtitle: 'Emergency History',
    items: [
      { key: 'A', label: 'Allergies', detail: 'Drug, food, or other allergies' },
      { key: 'M', label: 'Medications', detail: 'Current drugs, OTC, supplements, herbals' },
      { key: 'P', label: 'Past Medical History', detail: 'Chronic illnesses, prior admissions or surgeries' },
      { key: 'L', label: 'Last Meal', detail: 'Time and type of last oral intake' },
      { key: 'E', label: 'Events', detail: 'Events leading up to illness or injury' },
    ],
  },
  {
    id: 'abcde',
    name: 'ABCDE',
    subtitle: 'Primary Assessment',
    items: [
      { key: 'A', label: 'Airway', detail: 'Airway patency, stridor, secretions, C-spine' },
      { key: 'B', label: 'Breathing', detail: 'RR, SpO2, chest movement, percussion, auscultation' },
      { key: 'C', label: 'Circulation', detail: 'Pulse, BP, capillary refill, JVP, bleeding control' },
      { key: 'D', label: 'Disability', detail: 'GCS, pupils, focal neurology, glucose' },
      { key: 'E', label: 'Exposure', detail: 'Rashes, injuries, bleeding, temperature' },
    ],
  },
  {
    id: 'gcs',
    name: 'GCS',
    subtitle: 'Glasgow Coma Scale (3–15)',
    interactiveGcs: true,
    items: [],
  },
  {
    id: 'tincabed',
    name: 'TINCABED',
    subtitle: 'Differential Framework',
    items: [
      { key: 'T', label: 'Trauma', detail: 'Traumatic causes' },
      { key: 'I', label: 'Infection', detail: 'Bacterial, viral, fungal, parasitic' },
      { key: 'N', label: 'Neoplastic', detail: 'Benign or malignant lesions' },
      { key: 'C', label: 'Connective Tissue', detail: 'Connective tissue disorders' },
      { key: 'A', label: 'Autoimmune', detail: 'Autoimmune conditions' },
      { key: 'B', label: 'Blood Dyscrasias', detail: 'Hematologic disorders' },
      { key: 'E', label: 'Endocrine', detail: 'Endocrine disorders' },
      { key: 'D', label: 'Diabetes Mellitus', detail: 'Metabolic / diabetic etiology' },
    ],
  },
  {
    id: 'deadly_dozen',
    name: 'DEADLY DOZEN',
    subtitle: 'Chest Trauma Checklist',
    items: [
      { key: 'L1', group: 'Lethal Six', label: 'Airway obstruction', detail: 'Immediate life-threatening' },
      { key: 'L2', group: 'Lethal Six', label: 'Tension pneumothorax', detail: 'Immediate life-threatening' },
      { key: 'L3', group: 'Lethal Six', label: 'Cardiac tamponade', detail: 'Immediate life-threatening' },
      { key: 'L4', group: 'Lethal Six', label: 'Open pneumothorax', detail: 'Immediate life-threatening' },
      { key: 'L5', group: 'Lethal Six', label: 'Massive hemothorax', detail: 'Immediate life-threatening' },
      { key: 'L6', group: 'Lethal Six', label: 'Flail chest', detail: 'Immediate life-threatening' },
      { key: 'H1', group: 'Hidden Six', label: 'Thoracic aortic disruption', detail: 'Potentially life-threatening' },
      { key: 'H2', group: 'Hidden Six', label: 'Tracheobronchial disruption', detail: 'Potentially life-threatening' },
      { key: 'H3', group: 'Hidden Six', label: 'Myocardial contusion', detail: 'Potentially life-threatening' },
      { key: 'H4', group: 'Hidden Six', label: 'Traumatic diaphragmatic tear', detail: 'Potentially life-threatening' },
      { key: 'H5', group: 'Hidden Six', label: 'Esophageal disruption', detail: 'Potentially life-threatening' },
      { key: 'H6', group: 'Hidden Six', label: 'Pulmonary contusion', detail: 'Potentially life-threatening' },
    ],
  },
];
