import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  ShieldCheck,
  Zap,
  Sparkles,
  MessageSquare,
  ExternalLink,
  Target,
  Building2,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Info,
  Send,
  User,
  Share2,
  Star,
  ArrowUpRight, // ★ エラー修正：インポートを追加
} from 'lucide-react';

export default function InvestorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [includeTrustData, setIncludeTrustData] = useState(true);
  const [isRequestSent, setIsRequestSent] = useState(false);

  const investors = {
    'INV-001': {
      name: 'StartPass Capital',
      logoColor: 'bg-indigo-600',
      type: 'Independent VC',
      matchScore: 98,
      philosophy:
        'アーリーステージのSaaS領域に特化。単なる資金提供だけでなく、営業戦略の構築から徹底的に伴走します。',
      ticketSize: '¥3,000万 〜 ¥1.5億',
      leadStatus: 'Lead & Follow',
      sectors: ['SaaS', 'Fintech', 'Marketplace'],
      portfolio: ['CloudSign', 'SmartHR', 'NextEd'],
      matchingReason:
        '貴社のMRR成長率（月次12%）およびチャーンレートの低さが、弊社の投資基準を大幅に上回っています。',
      capitalist: {
        name: '佐藤 健太',
        role: 'General Partner',
        desc: '元シリアルアントレプレナー。3社の売却経験を持つ。',
      },
    },
  };

  const currentInv = investors[id] || investors['INV-001'];

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden text-left">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/investors')}
              className="p-2 hover:bg-slate-50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
            </button>
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-left">
                Investor Profile
              </span>
              <h1 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter text-left">
                {currentInv.name}
              </h1>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-12 scrollbar-hide text-left">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <section className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-start text-left">
                <div
                  className={`w-24 h-24 ${currentInv.logoColor} rounded-[2rem] flex items-center justify-center text-white text-3xl font-black shadow-2xl shrink-0`}
                >
                  {currentInv.name.charAt(0)}
                </div>
                <div className="flex-1 space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight text-left">
                      {currentInv.name}
                    </h2>
                    <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded-lg uppercase">
                      VC
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-500 leading-relaxed text-left">
                    {currentInv.philosophy}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentInv.sectors.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg"
                      >
                        #{s}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-6 text-left">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 text-left">
                    <Target className="w-4 h-4" /> Investment Specs
                  </h3>
                  <div className="space-y-4 text-left">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase mb-1 text-left">
                        Ticket Size
                      </p>
                      <p className="text-lg font-black text-slate-900 italic text-left">
                        {currentInv.ticketSize}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase mb-1 text-left">
                        Lead / Follow
                      </p>
                      <p className="text-lg font-black text-slate-900 italic text-left">
                        {currentInv.leadStatus}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-[2rem] p-8 shadow-xl text-left relative overflow-hidden">
                  <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-4 text-left">
                    Main Capitalist
                  </h3>
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white font-black">
                      SK
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-white text-left">
                        {currentInv.capitalist.name}
                      </p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase text-left">
                        {currentInv.capitalist.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <section className="space-y-6 text-left">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-4 text-left">
                  Main Portfolio
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  {currentInv.portfolio.map((p) => (
                    <div
                      key={p}
                      className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-indigo-300 transition-all text-left"
                    >
                      <span className="text-xs font-black text-slate-900 text-left">
                        {p}
                      </span>
                      <ArrowUpRight className="w-3 h-3 text-slate-300 group-hover:text-indigo-500" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-4 space-y-8 text-left">
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-lg space-y-6 text-left">
                <div className="flex items-center justify-between text-left">
                  <div className="p-3 bg-indigo-50 rounded-2xl text-left">
                    <Zap className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-indigo-400 uppercase text-right">
                      Match Score
                    </p>
                    <p className="text-3xl font-black text-indigo-600 italic leading-none text-right">
                      {currentInv.matchScore}%
                    </p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left mb-2">
                    AI Matching Root
                  </p>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed italic text-left">
                    「{currentInv.matchingReason}」
                  </p>
                </div>
              </div>

              <section className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl space-y-8 text-left border border-indigo-500/30">
                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-2 text-indigo-400 text-left">
                    <Sparkles className="w-4 h-4" />
                    <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-left">
                      Intro Request
                    </h3>
                  </div>
                  <h4 className="text-xl font-black text-white tracking-tight text-left">
                    投資家への紹介を打診
                  </h4>
                </div>
                {!isRequestSent ? (
                  <div className="space-y-6 text-left">
                    <button
                      onClick={() => setIsRequestSent(true)}
                      className="w-full py-5 bg-white text-slate-900 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-50 transition-all flex items-center justify-center gap-3"
                    >
                      <Send className="w-4 h-4" /> StartPass 事務局に打診する
                    </button>
                    <p className="text-[9px] text-slate-500 text-center leading-relaxed">
                      ※TrustPass 監査済みデータを同封して打診します。
                    </p>
                  </div>
                ) : (
                  <div className="py-8 flex flex-col items-center text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                    <p className="text-sm font-black text-white">
                      打診を完了しました
                    </p>
                  </div>
                )}
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
