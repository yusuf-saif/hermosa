import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { ClerkingEntry } from '../db/db';

(pdfMake as unknown as { vfs: unknown }).vfs =
  (pdfFonts as unknown as { pdfMake?: { vfs?: unknown } }).pdfMake?.vfs || pdfFonts;

export async function computePayloadHash(entry: ClerkingEntry): Promise<string> {
  const canonical = JSON.stringify({
    biodata: entry.biodata,
    presentingComplaint: entry.presentingComplaint,
    historyPresentingComplaint: entry.historyPresentingComplaint,
    clerkingNotes: entry.clerkingNotes,
    summary: entry.summary,
  });
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function isEntryTamperedSinceSignOff(entry: ClerkingEntry): Promise<boolean> {
  if (!entry.signedBy || !entry.payloadHash) return false;
  const currentHash = await computePayloadHash(entry);
  return currentHash !== entry.payloadHash;
}

export function exportClerkingPdf(entry: ClerkingEntry, tampered = false): void {
  const docDefinition: Record<string, unknown> = {
    pageSize: 'A4',
    pageMargins: [40, 46, 40, 46],
    content: [
      { text: 'HERMOSA — CLINICAL CLERKING RECORD', fontSize: 15, bold: true, color: '#0F172A' },
      {
        text: `${entry.rotation} • ${entry.encounterDate} ${entry.encounterTime}`,
        fontSize: 10,
        color: '#64748B',
        margin: [0, 2, 0, 12],
      },
      {
        table: {
          widths: ['*', '*'],
          body: [
            [
              `Patient Tag: ${entry.biodata.identifier || '—'}`,
              `Age / Sex: ${entry.biodata.age || '—'} / ${entry.biodata.sex || '—'}`,
            ],
            [
              `Tribe / Religion: ${entry.biodata.tribe || '—'} / ${entry.biodata.religion || '—'}`,
              `Occupation: ${entry.biodata.occupation || '—'}`,
            ],
            [
              `Marital: ${entry.biodata.maritalStatus || '—'}`,
              `Area: ${entry.biodata.address || '—'}`,
            ],
          ],
        },
        margin: [0, 0, 0, 12],
      },
      { text: 'Presenting Complain', bold: true, margin: [0, 6, 0, 2] },
      { text: entry.presentingComplaint || '—', margin: [0, 0, 0, 10] },
      { text: 'History of Present Complain', bold: true, margin: [0, 4, 0, 2] },
      { text: entry.historyPresentingComplaint || '—', margin: [0, 0, 0, 10] },
      { text: 'Clerking Notes', bold: true, margin: [0, 4, 0, 2] },
      { text: entry.clerkingNotes || '—', margin: [0, 0, 0, 10] },
      { text: 'Summary', bold: true, margin: [0, 4, 0, 2] },
      { text: entry.summary || '—', margin: [0, 0, 0, 14] },
      entry.signedBy
        ? {
            stack: [
              {
                text: `Signed by ${entry.signedBy} (${entry.signedRank})`,
                bold: true,
                color: tampered ? '#B45309' : '#0F766E',
              },
              {
                text: tampered
                  ? 'Warning: Case content was modified after supervisor sign-off.'
                  : `Verification SHA-256: ${entry.payloadHash.slice(0, 16)}...`,
                fontSize: 8,
                color: tampered ? '#B45309' : '#64748B',
                margin: [0, 2, 0, 0],
              },
              ...(entry.signatureDataUrl
                ? [{ image: entry.signatureDataUrl, width: 130, margin: [0, 6, 0, 0] }]
                : []),
            ],
          }
        : { text: 'Unsigned', color: '#64748B', fontSize: 10 },
    ],
  };

  pdfMake
    .createPdf(docDefinition)
    .download(`hermosa-${entry.encounterDate}-${entry.id.slice(0, 6)}.pdf`);
}
