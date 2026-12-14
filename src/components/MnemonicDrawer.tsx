import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { MNEMONIC_GUIDES } from '../data/mnemonics';

interface MnemonicDrawerProps {
  open: boolean;
  onClose: () => void;
  onInsertText: (snippet: string) => void;
}

export const MnemonicDrawer: React.FC<MnemonicDrawerProps> = ({ open, onClose, onInsertText }) => {
  const [selectedId, setSelectedId] = useState<string>('socrates');
  const [eye, setEye] = useState<number>(4);
  const [verbal, setVerbal] = useState<number>(5);
  const [motor, setMotor] = useState<number>(6);

  if (!open) return null;

  const active = MNEMONIC_GUIDES.find((m) => m.id === selectedId) || MNEMONIC_GUIDES[0];
  const totalGcs = eye + verbal + motor;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">Clinical Reference</p>
            <h2 className="text-lg font-bold text-slate-900">Mnemonic Drawer</h2>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-100 px-4 py-2.5">
          {MNEMONIC_GUIDES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedId === m.id ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">{active.name}</h3>
              <p className="text-xs text-slate-500">{active.subtitle}</p>
            </div>
            {!active.interactiveGcs && (
              <button
                onClick={() => {
                  const text = active.items.map((i) => `${i.key} (${i.label}): `).join('\n');
                  onInsertText(`\n[${active.name}]\n${text}\n`);
                  onClose();
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
              >
                <Plus className="h-3.5 w-3.5" /> Insert Template
              </button>
            )}
          </div>

          {active.interactiveGcs ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-700">Eye Opening (1–4)</p>
                <div className="mt-1.5 grid grid-cols-4 gap-2">
                  {[4, 3, 2, 1].map((n) => (
                    <button
                      key={n}
                      onClick={() => setEye(n)}
                      className={`rounded-xl border py-2 text-xs font-bold ${
                        eye === n ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      E{n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">Verbal Response (1–5)</p>
                <div className="mt-1.5 grid grid-cols-5 gap-2">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <button
                      key={n}
                      onClick={() => setVerbal(n)}
                      className={`rounded-xl border py-2 text-xs font-bold ${
                        verbal === n ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      V{n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">Motor Response (1–6)</p>
                <div className="mt-1.5 grid grid-cols-6 gap-1.5">
                  {[6, 5, 4, 3, 2, 1].map((n) => (
                    <button
                      key={n}
                      onClick={() => setMotor(n)}
                      className={`rounded-xl border py-2 text-xs font-bold ${
                        motor === n ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      M{n}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-2xl border p-4 ${totalGcs <= 8 ? 'border-red-200 bg-red-50' : 'border-slate-200 bg-slate-50'}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total GCS Score</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-950">
                  {totalGcs} / 15 <span className="text-sm font-normal text-slate-600">(E{eye} V{verbal} M{motor})</span>
                </p>
                {totalGcs <= 8 && (
                  <p className="mt-1 text-xs font-semibold text-red-700">Score ≤ 8 indicates severe neurological impairment / coma.</p>
                )}
                <button
                  onClick={() => {
                    onInsertText(`\nGCS: ${totalGcs}/15 (E${eye} V${verbal} M${motor})\n`);
                    onClose();
                  }}
                  className="mt-3 w-full rounded-xl bg-slate-950 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Insert GCS into Notes
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {active.items.map((item) => (
                <div key={`${item.key}-${item.label}`} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-xs font-bold text-white">
                      {item.key}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                  </div>
                  <p className="mt-1 pl-8 text-xs text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
