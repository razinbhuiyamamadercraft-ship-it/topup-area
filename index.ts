export const taka = (n: number) => `৳${n.toLocaleString('en-US')}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' });

export function uid(prefix: string): string {
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  const rand = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export const isPlayerId = (v: string) => /^\d{6,14}$/.test(v);
export const isBdPhone = (v: string) => /^01[3-9]\d{8}$/.test(v);
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isTrxRef = (v: string) => /^[A-Za-z0-9-]{5,30}$/.test(v);

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    el.remove();
    return ok;
  }
}

export const methodLabel = { bkash: 'bKash Demo', nagad: 'Nagad Demo', wallet: 'Wallet Demo' } as const;
export const payLabel = { pending: 'Pending', successful: 'Successful (Demo)', failed: 'Failed (Demo)' } as const;
export const deliveryLabel = { pending: 'Pending', processing: 'Processing (Demo)', completed: 'Completed (Demo)', failed: 'Failed (Demo)' } as const;
