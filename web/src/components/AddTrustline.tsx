'use client';
import { useState } from 'react';
import { buildAddUsdcTrustlineXDR } from '@/lib/trustline';
import { signAndSubmit } from '@/lib/sign';

type Status = 'idle' | 'working' | 'done' | 'error';

export default function AddTrustline({
  publicKey,
  onDone,
}: {
  publicKey: string;
  onDone: () => void;
}) {
  const [status, setStatus] = useState<Status>('idle');

  const add = async () => {
    setStatus('working');
    try {
      const xdr = await buildAddUsdcTrustlineXDR(publicKey);
      await signAndSubmit(xdr, publicKey);
      setStatus('done');
      onDone();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Failed to add trustline');
      setStatus('error');
    }
  };

  return (
    <button
      onClick={add}
      disabled={status === 'working'}
      className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white transition-all hover:bg-slate-700 disabled:opacity-50 border border-slate-700"
    >
      <div className={`h-1.5 w-1.5 rounded-full bg-emerald-500 ${status === 'working' ? 'animate-ping' : ''}`} />
      {status === 'working' ? 'Adding...' : status === 'done' ? 'USDC Added' : 'Add USDC Trustline'}
    </button>
  );
}
