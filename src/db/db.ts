import Dexie, { Table } from 'dexie';

export type EditionTier = 'e_lite_500' | 'e_pro_1000' | 'physical_order';

export interface WorkspaceProfile {
  id: string;
  fullName: string;
  rotation: string;
  edition: EditionTier;
  createdAt: number;
}

export interface PatientBiodata {
  identifier: string;
  age: string;
  sex: 'Male' | 'Female' | 'Other' | '';
  tribe: string;
  religion: string;
  occupation: string;
  maritalStatus: string;
  address: string;
}

export interface ClerkingEntry {
  id: string;
  rotation: string;
  encounterDate: string;
  encounterTime: string;
  biodata: PatientBiodata;
  presentingComplaint: string;
  historyPresentingComplaint: string;
  clerkingNotes: string;
  summary: string;
  signedBy: string;
  signedRank: string;
  signatureDataUrl: string;
  payloadHash: string;
  signedAt: number | null;
  syncState: 'local_only' | 'dirty' | 'synced';
  createdAt: number;
  updatedAt: number;
}

export class HermosaDB extends Dexie {
  profile!: Table<WorkspaceProfile, string>;
  entries!: Table<ClerkingEntry, string>;

  constructor() {
    super('HermosaClerkingDB');
    this.version(1).stores({
      profile: 'id',
    });
    this.version(2).stores({
      profile: 'id',
      entries: 'id, rotation, encounterDate, syncState, updatedAt',
    });
  }
}

export const db = new HermosaDB();
