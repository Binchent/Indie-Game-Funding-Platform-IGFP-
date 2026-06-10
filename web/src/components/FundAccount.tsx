'use client';
import { useState } from 'react';
import { fundTestnetAccount } from '@/lib/stellar';

export default function FundAccount({
  publicKey,
  onFunded,
}: {
  publicKey: string;
  onFunded: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const fund = async () => {
    setLoading(true);
    try {
      await fundTestnetAccount(publicKey);
      onFunded();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Funding failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={fund}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white transition-all hover:bg-slate-700 disabled:opacity-50 border border-slate-700"
    >
      <div className={`h-1.5 w-1.5 rounded-full bg-indigo-500 ${loading ? 'animate-ping' : ''}`} />
      {loading ? 'Funding...' : 'Fund with Friendbot'}
    </button>
  );
}
