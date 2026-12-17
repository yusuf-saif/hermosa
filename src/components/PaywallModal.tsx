import React, { useState } from 'react';
import { Check, Loader2, Lock, X } from 'lucide-react';
import { Account, TierId, TIERS, startCheckout } from '../services/account';
import { VIRTUAL_TIERS } from '../data/catalog';

interface PaywallModalProps {
  account: Account;
  reason?: string;
  onClose: () => void;
  onPaid: (tierId: TierId, reference: string) => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ account, reason, onClose, onPaid }) => {
  const [tierId, setTierId] = useState<TierId>(account.subscription.tierId);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pay = async () => {
    setPaying(true);
    setError(null);
    try {
      const { reference } = await startCheckout(account, tierId);
      onPaid(tierId, reference);
    } catch {
      setError('Payment could not be completed. Please try again.');
      setPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/60 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="paywall-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-plum-600">
              <Lock className="h-3.5 w-3.5" /> Activate your Virtual Copy
            </p>
            <h3 id="paywall-title" className="mt-1 font-editorial text-2xl font-semibold text-slate-950">
              {reason ?? 'Choose a plan to start using Hermosa'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={paying}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-3">
          {VIRTUAL_TIERS.map((t) => {
            const selected = t.id === tierId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierId(t.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selected ? 'border-plum-700 bg-plum-50 ring-1 ring-plum-700' : 'border-slate-200 hover:border-plum-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-950">{t.name}</span>
                  <span className="font-mono text-sm font-bold text-plum-700">
                    {t.price} <span className="text-xs font-medium text-slate-500">{t.cadence}</span>
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-600">
                  {t.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-plum-600" /> {f}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {error && <p className="mt-4 text-xs font-semibold text-red-700">{error}</p>}

        <button
          type="button"
          onClick={pay}
          disabled={paying}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-700 py-3.5 text-sm font-bold text-white transition hover:bg-plum-800 disabled:opacity-70"
        >
          {paying ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Processing payment…
            </>
          ) : (
            <>Pay {TIERS[tierId].price} & unlock</>
          )}
        </button>
        <p className="mt-2 text-center text-[11px] text-slate-500">
          Billed monthly to {account.email}. Payment gateway not yet connected — this is a demo checkout.
        </p>
      </div>
    </div>
  );
};
