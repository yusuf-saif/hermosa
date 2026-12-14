import Dexie, { Table } from 'dexie';

export type EditionTier = 'e_lite_500' | 'e_pro_1000' | 'physical_order';

export interface WorkspaceProfile {
  id: string;
  fullName: string;
  rotation: string;
  edition: EditionTier;
  createdAt: number;
}

export class HermosaDB extends Dexie {
  profile!: Table<WorkspaceProfile, string>;

  constructor() {
    super('HermosaClerkingDB');
    this.version(1).stores({
      profile: 'id',
    });
  }
}

export const db = new HermosaDB();
