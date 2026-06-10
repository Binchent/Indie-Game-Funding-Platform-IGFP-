'use client';
import { useState, useCallback } from 'react';
import { useWallet } from '@/hooks/useWallet';
import ConnectWallet from '@/components/ConnectWallet';
import FundAccount from '@/components/FundAccount';
import AddTrustline from '@/components/AddTrustline';
import BalanceCard from '@/components/BalanceCard';
import SendPayment from '@/components/SendPayment';
import GameFunding from '@/components/GameFunding';

export default function Home() {
  const wallet = useWallet();
  const { publicKey, connecting } = wallet;
  const [refreshKey, setRefreshKey] = useState(0);
  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  return (
    <main className="min-h-screen w-full bg-[#0a0f1e] text-slate-100 selection:bg-indigo-500/30">
      {/* Ambient background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 py-12 lg:py-20">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">  
          <div>
            <div className="flex items-center gap-2 mb-2">
               <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">Live on Testnet</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic leading-none">
              IGFP<span className="text-indigo-500">.</span>Funding
            </h1>
            <p className="mt-3 text-lg text-slate-400 font-medium max-w-md">
              Empowering Filipino indie game developers through tokenized revenue shares on Stellar.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <ConnectWallet {...wallet} />
            {publicKey && (
              <span className="text-[10px] font-mono text-slate-500 bg-slate-800/50 px-2 py-1 rounded border border-slate-700/50">
                {publicKey.slice(0, 6)}...{publicKey.slice(-6)}
              </span>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-7 space-y-8">
            <GameFunding publicKey={publicKey} />
            
            {publicKey && (
              <section className="rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm p-8 shadow-2xl overflow-hidden relative group">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                  <span className="h-px w-8 bg-slate-800" />
                  Direct Developer Support
                </h2>
                <SendPayment publicKey={publicKey} onSent={refresh} />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            {!publicKey && !connecting ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-10 text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8-0v4h8z" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Wallet Required</h3>
                  <p className="mb-8 text-sm text-slate-400 leading-relaxed">
                    Connect your Freighter wallet to invest in local indie games and manage your revenue share tokens.
                  </p>
                  <a
                    href="https://freighter.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-bold transition-colors"
                  >
                    Get Freighter Extension
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
                </div>
              </div>
            ) : publicKey && (
              <section className="rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
                <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                  <span className="h-px w-8 bg-slate-800" />
                  Your Portfolio
                </h2>
                
                <div className="mb-8 flex flex-wrap gap-2">
                  <FundAccount publicKey={publicKey} onFunded={refresh} />
                  <AddTrustline publicKey={publicKey} onDone={refresh} />
                </div>

                <BalanceCard publicKey={publicKey} refreshKey={refreshKey} />
                
                <button
                  onClick={refresh}
                  className="mt-8 group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-colors"
                >
                  <svg className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Sync Investment Data
                </button>
              </section>
            )}

            <div className="rounded-2xl border border-slate-800 bg-indigo-500/5 p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-4">Platform Benefits</h3>
              <ul className="space-y-4">
                {[
                  { title: 'Tokenized Shares', desc: 'Receive digital tokens representing your stake in the game.' },
                  { title: 'Automated Payouts', desc: 'Revenue shares are distributed instantly via Soroban.' },
                  { title: 'Support Local', desc: 'Directly fund the next generation of Filipino game devs.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-200">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <footer className="mt-24 border-t border-slate-800 pt-12 text-center">      
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-600 mb-2">Built for StellarX PH @ PUP QC</p>
          <div className="flex justify-center items-center gap-4 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
             {/* Simple visual placeholders for logos */}
             <div className="h-6 w-20 bg-slate-700 rounded" />
             <div className="h-6 w-24 bg-slate-700 rounded" />
          </div>
        </footer>
      </div>
    </main>
  );
}
