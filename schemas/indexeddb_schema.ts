/**
 * Hermosa Digital Clerking Journal (PWA)
 * Local-First IndexedDB Schema & TypeScript Interfaces (Dexie.js)
 */

import Dexie, { Table } from 'dexie';

export type CoverThemeId = 'doctor_loading' | 'future_doctor' | 'wave';
export type PaperStyleId = 'plain' | 'ruled' | 'dotted';
export type SyncState = 'local_only' | 'dirty' | 'synced';

export interface UserProfile {
  id: string; // 'current_user' or backend user UUID
  owner_display_name: string; // "This Journal belongs to..."
  institution: string;
  graduation_year?: number;
  cover_theme: CoverThemeId;
  paper_style: PaperStyleId;
  pin_hash?: string | null; // SHA-256 salted hash for local app lock
  biometric_enabled: boolean;
  license_status: 'inactive' | 'active';
  last_pulled_at: number; // Server sync watermark (UTC ms)
  updated_at: number;
}

export interface PatientBiodata {
  identifier: string; // Initials / Ward & Bed tag (de-identified)
  age: string;        // e.g. "34 yrs" or "6 mos"
  sex: 'Male' | 'Female' | 'Other' | '';
  tribe: string;
  religion: string;
  occupation: string;
  marital_status: string;
  address: string;    // General locality/area only
}

export interface ClerkingCase {
  id: string; // Client-generated UUIDv4
  template_version: string; // e.g., "1.0.0"
  rotation_tag: string; // e.g., "Internal Medicine", "Surgery", "Pediatrics", "O&G"
  encounter_date: string; // YYYY-MM-DD
  encounter_time: string; // HH:mm
  patient_biodata: PatientBiodata;
  presenting_complaint: string;
  history_presenting_complaint: string;
  canvas_body_markdown: string; // Long-form clerking notes (dotted pages equivalent)
  summary_presentation: string; // Dedicated Summary page equivalent
  is_signed_off: boolean;
  is_deleted: boolean;
  sync_state: SyncState;
  created_at: number; // UTC epoch ms
  updated_at: number; // UTC epoch ms
}

export interface SupervisorSignoff {
  id: string; // UUIDv4
  case_id: string; // Foreign key -> ClerkingCase.id
  supervisor_name: string;
  supervisor_rank: string; // e.g., "Registrar", "Senior Registrar", "Consultant"
  signature_data_url: string; // PNG/SVG canvas signature
  tamper_hash: string; // SHA-256 digest of case content at time of signature
  signed_at: number; // UTC epoch ms
}

export interface MnemonicItem {
  id: string; // e.g., 'socrates', 'ample', 'abcde', 'gcs', 'tincabed', 'deadly_dozen'
  title: string;
  subtitle: string;
  category: 'History' | 'Emergency' | 'Neurology' | 'Differentials' | 'Trauma';
  is_interactive?: boolean;
  entries: Array<{
    key: string;
    label: string;
    description: string;
    group?: string;
  }>;
}

export class HermosaLocalDB extends Dexie {
  profile!: Table<UserProfile, string>;
  cases!: Table<ClerkingCase, string>;
  signoffs!: Table<SupervisorSignoff, string>;
  mnemonics!: Table<MnemonicItem, string>;

  constructor() {
    super('HermosaJournalDB');

    this.version(1).stores({
      profile: 'id',
      cases: 'id, rotation_tag, encounter_date, is_signed_off, is_deleted, sync_state, updated_at',
      signoffs: 'id, case_id, signed_at',
      mnemonics: 'id, category',
    });
  }
}

export const db = new HermosaLocalDB();
