'use client';
import { useState, useEffect } from 'react';
import { fetchBalances, type Balances } from '@/lib/balances';

export default function BalanceCard({
  publicKey,
  refreshKey,
}: {
  publicKey: string;
  refreshKey: number;
}) {
  const [balances, setBalances] = useState<Balances | null>(null);
  const [loading, setLoading] = useState(true);

  // Use state adjustment during render to reset loading state when keys change.
  // This avoids synchronous state updates inside useEffect.
  const [prevKeys, setPrevKeys] = useState({ publicKey, refreshKey });
  if (prevKeys.publicKey !== publicKey || prevKeys.refreshKey !== refreshKey) {
    setPrevKeys({ publicKey, refreshKey });
    setLoading(true);
  }

  useEffect(() => {
    let active = true;
    fetchBalances(publicKey)
      .then((b) => active && setBalances(b))
      .catch(() => active && setBalances(null))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [publicKey, refreshKey]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <div className="h-24 rounded-xl bg-slate-900/50 animate-pulse border border-slate-800/50" />
        <div className="h-24 rounded-xl bg-slate-900/50 animate-pulse border border-slate-800/50" />
      </div>
    );
  }

  if (balances && !balances.funded) {
    return (
      <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
        <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">Account Not Funded</p>
      </div>
    );
  }

  if (!balances) {
    return (
      <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
        <p className="text-xs font-bold text-red-400 uppercase tracking-wider">Failed to load balances</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/50 p-6 transition-all hover:bg-slate-900/50">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Stellar Lumens</p>
            <p className="text-3xl font-black text-white italic tracking-tighter leading-none break-all">
              {balances.xlm} <span className="text-xs text-indigo-500/60 not-italic ml-1">XLM</span>
            </p>
          </div>
          <div className="h-10 w-10 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 group-hover:scale-110 transition-transform">
             <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
        </div>
      </div>
      
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/50 p-6 transition-all hover:bg-slate-900/50">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">USDC Stablecoin</p>
            <p className="text-3xl font-black text-emerald-400 italic tracking-tighter leading-none break-all">
              {balances.usdc} <span className="text-xs text-emerald-500/60 not-italic ml-1">USDC</span>
            </p>
          </div>
          <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 group-hover:scale-110 transition-transform">
             <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
