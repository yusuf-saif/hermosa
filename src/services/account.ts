/**
 * Account + subscription state for the Virtual Copy.
 *
 * Flow: sign up (free) → dashboard in preview mode → pay → subscription active.
 *
 * NOTE: there is no backend or payment gateway wired yet. The account is kept in
 * localStorage and `startCheckout` is a stub. Replace it with the real gateway
 * (e.g. Paystack / Flutterwave inline checkout) and verify the transaction on the
 * server (`/api/v1/license/*`) before marking the subscription active.
 */

export type TierId = 'lite_500' | 'pro_1000';

export const TIERS: Record<TierId, { name: string; price: string; amountKobo: number }> = {
  lite_500: { name: 'Virtual Copy Lite', price: '₦500', amountKobo: 50_000 },
  pro_1000: { name: 'Virtual Copy Pro', price: '₦1,000', amountKobo: 100_000 },
};

export interface Subscription {
  status: 'inactive' | 'active';
  tierId: TierId;
  activatedAt?: number;
  renewsAt?: number;
  reference?: string;
}

export interface Account {
  fullName: string;
  email: string;
  rotation: string;
  createdAt: number;
  subscription: Subscription;
}

const KEY = 'hermosa.account.v1';
const MONTH_MS = 30 * 24 * 60 * 60 * 1000;

export function loadAccount(): Account | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const acc = JSON.parse(raw) as Account;
    // Lapse expired subscriptions back to preview mode.
    if (acc.subscription.status === 'active' && acc.subscription.renewsAt && acc.subscription.renewsAt < Date.now()) {
      acc.subscription = { ...acc.subscription, status: 'inactive' };
    }
    return acc;
  } catch {
    return null;
  }
}

export function saveAccount(acc: Account | null) {
  try {
    if (acc) localStorage.setItem(KEY, JSON.stringify(acc));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable (private mode) — session stays in memory */
  }
}

export function createAccount(input: { fullName: string; email: string; rotation: string; tierId?: TierId }): Account {
  return {
    fullName: input.fullName,
    email: input.email.toLowerCase(),
    rotation: input.rotation,
    createdAt: Date.now(),
    subscription: { status: 'inactive', tierId: input.tierId ?? 'pro_1000' },
  };
}

export function isActive(acc: Account) {
  return acc.subscription.status === 'active';
}

/** Payment stub — swap for the real gateway. Resolves with a transaction reference. */
export async function startCheckout(acc: Account, tierId: TierId): Promise<{ reference: string }> {
  void acc;
  void tierId;
  await new Promise((r) => setTimeout(r, 1200));
  return { reference: `DEMO-${Date.now().toString(36).toUpperCase()}` };
}

export function activate(acc: Account, tierId: TierId, reference: string): Account {
  const now = Date.now();
  return {
    ...acc,
    subscription: { status: 'active', tierId, activatedAt: now, renewsAt: now + MONTH_MS, reference },
  };
}
