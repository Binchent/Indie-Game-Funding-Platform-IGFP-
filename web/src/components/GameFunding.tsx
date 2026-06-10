'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  contractConfigured,
  readSavingsState,
  buildContributeXDR,
} from '@/lib/contract';
import { submitSignedXDR, pollTransaction } from '@/lib/payment';
import { NETWORK_PASSPHRASE } from '@/lib/stellar';

export default function GameFunding({ publicKey }: { publicKey: string | null }) {
  const configured = contractConfigured();
  const [state, setState] = useState<{ saved: number; target: number } | null>(null);
  const [loading, setLoading] = useState(configured);
  
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!configured) return;
    setLoading(true);
    setError('');
    try {
      const s = await readSavingsState();
      setState(s);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to read contract');
    } finally {
      setLoading(false);
    }
  }, [configured]);

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      // Use a microtask to avoid synchronous state update in effect body
      Promise.resolve().then(() => {
        if (mounted) refresh();
      });
    }
    return () => {
      mounted = false;
    };
  }, [refresh, publicKey]);

  const invest = async () => {
    if (!publicKey) return;
    setBusy(true);
    setMsg('');
    setError('');
    try {
      const xdr = await buildContributeXDR(publicKey, Number(amount));
      const freighter = await import('@stellar/freighter-api');
      const signed = await freighter.signTransaction(xdr, {
        networkPassphrase: NETWORK_PASSPHRASE,
        address: publicKey,
      });
      if (signed.error) {
        throw new Error(
          typeof signed.error === 'string' ? signed.error : 'Signing was rejected',
        );
      }
      const hash = await submitSignedXDR(signed.signedTxXdr);
      await pollTransaction(hash);
      setMsg('Investment successful! You are now a stakeholder.');
      setAmount('');
      await refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Investment failed');
    } finally {
      setBusy(false);
    }
  };

  if (!configured) {
    return (
      <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center">  
        <h2 className="text-xl font-bold text-slate-200">Active Project: Anito Defend</h2>
        <p className="mt-2 text-sm text-slate-400">
          Philippine mythology-inspired strategy game. Deployment required to activate investment escrow.
        </p>
        <div className="mt-4 flex justify-center">
           <code className="rounded bg-slate-800 px-3 py-1 text-xs text-indigo-400">.\scripts\deploy.ps1</code>
        </div>
      </div>
    );
  }

  const pct =
    state && state.target > 0
      ? Math.min(100, Math.round((state.saved / state.target) * 100))
      : 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-2xl">
      <div className="h-48 bg-gradient-to-br from-indigo-900 to-slate-900 p-8 flex flex-col justify-end"> 
        <span className="mb-2 w-max rounded-full bg-indigo-500/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-indigo-400 border border-indigo-500/30">
          Featured Game
        </span>
        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Anito Defend</h2>
        <p className="text-slate-400 text-sm">Strategic Defense of the Pearl of the Orient</p>
      </div>

      <div className="p-8">
        {loading && <p className="animate-pulse text-sm text-slate-500">Syncing with Soroban RPC...</p>}  

        {!loading && state && (
          <>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Development Capital Raised</p>
                <div className="flex items-baseline gap-2 flex-wrap">
                   <span className="text-xl sm:text-2xl font-black text-indigo-400">
                     ${state.saved.toLocaleString()} <span className="text-xs">USDC</span>
                   </span>
                   <span className="text-xs font-bold text-slate-600">
                     / ${state.target.toLocaleString()} Goal
                   </span>
                </div>
              </div>
              <span className="text-2xl sm:text-3xl font-black text-slate-700">{pct}%</span>
            </div>

            <div className="relative h-4 w-full overflow-hidden rounded-full bg-slate-900">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400 transition-all duration-1000"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                  <input
                    type="number"
                    placeholder="Investment Amount (USDC)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 py-3 pl-8 pr-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <button
                  onClick={invest}
                  disabled={busy || !publicKey || !amount}
                  className="rounded-lg bg-indigo-600 px-8 py-3 font-black uppercase tracking-tighter text-white transition-all hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] disabled:opacity-50"
                >
                  {busy ? 'SIGNING...' : 'INVEST NOW'}
                </button>
              </div>

              {!publicKey && (
                <p className="text-center text-xs text-slate-500">
                  Connect wallet to view investment opportunities.
                </p>
              )}
            </div>
          </>
        )}

        {msg && (
          <div className="mt-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm font-bold text-emerald-400">
            ✓ {msg}
          </div>
        )}
        {error && (
          <div className="mt-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm font-bold text-red-400">
            ⚠ {error}
          </div>
        )}
      </div>

      <div className="bg-slate-900/50 p-6 border-t border-slate-700">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Investment Info</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-slate-800 p-3 border border-slate-700">
            <p className="text-xs font-bold text-indigo-400 uppercase">Revenue Share</p>
            <p className="text-[10px] text-slate-500 mt-1">Smart contract automatically distributes revenue to token holders.</p>
          </div>
          <div className="rounded-lg bg-slate-800 p-3 border border-slate-700">
            <p className="text-xs font-bold text-indigo-400 uppercase">Transparent Funding</p>
            <p className="text-[10px] text-slate-500 mt-1">Verify capital usage and project milestones on-chain.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
