import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Search,
  Filter,
  Star,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Building2,
  Users,
  Target,
  ChevronRight,
  Sparkles,
  SearchCode,
  Landmark,
  Briefcase,
  Info,
} from 'lucide-react';

export default function InvestorNetworkPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const navigate = useNavigate();

  // --- 投資家モックデータ (300社連携の一部をシミュレート) ---
  const investors = [
    {
      id: 'INV-001',
      name: 'StartPass Capital',
      type: 'VC',
      tags: ['Seed', 'Series A', 'SaaS'],
      matchScore: 98,
      isTrustPassPartner: true,
      description:
        '独立系VC。アーリーステージのSaaS・プラットフォーム領域に特化。',
      logoColor: 'bg-indigo-600',
      recentInvestments: ['CloudSign', 'SmartHR (Exit)'],
    },
    {
      id: 'INV-002',
      name: 'Global Frontier Ventures',
      type: 'VC',
      tags: ['Series A', 'Later', 'Deep Tech'],
      matchScore: 85,
      isTrustPassPartner: true,
      description:
        'グローバル展開を支援するトップティアVC。技術的参入障壁の高い事業を好む。',
      logoColor: 'bg-slate-800',
      recentInvestments: ['NeoMobility', 'SpaceBio'],
    },
    {
      id: 'INV-003',
      name: 'テック事業会社 CVC',
      type: 'CVC',
      tags: ['Series A', 'Synergy', 'Enterprise'],
      matchScore: 72,
      isTrustPassPartner: false,
      description:
        '大手IT企業によるCVC。事業シナジーを重視し、アライアンスを含めた出資。',
      logoColor: 'bg-emerald-600',
      recentInvestments: ['AdTech Pro'],
    },
    {
      id: 'INV-004',
      name: 'Blue Chip Angels',
      type: 'Angel',
      tags: ['Pre-Seed', 'Seed'],
      matchScore: 92,
      isTrustPassPartner: true,
      description:
        'シリアルアントレプレナーによるエンジェルグループ。ハンズオン支援が強力。',
      logoColor: 'bg-rose-500',
      recentInvestments: ['NextFintech'],
    },
  ];

  // フィルタリングロジック
  const filteredInvestors = useMemo(() => {
    return investors.filter((inv) => {
      const matchesSearch = inv.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'ALL' || inv.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType]);

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden text-left">
        {/* ヘッダー */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-20">
          <div className="flex items-center gap-4 text-left">
            <h1 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">
              Investor Network
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase">
                TrustPass V2 Verified Access
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 scrollbar-hide text-left">
          <div className="max-w-6xl mx-auto space-y-10">
            {/* AIレコメンド・ヒーローセクション */}
            <section className="bg-slate-900 rounded-[3rem] p-10 relative overflow-hidden shadow-2xl text-left">
              <div className="absolute top-0 right-0 p-12 opacity-10 text-white">
                <Sparkles className="w-40 h-40" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500 rounded-xl shadow-lg shadow-indigo-500/20">
                    <Zap className="w-6 h-6 text-white fill-white/20" />
                  </div>
                  <h2 className="text-white text-xs font-black uppercase tracking-[0.3em]">
                    AI Matching Recommended
                  </h2>
                </div>
                <div className="max-w-2xl">
                  <h3 className="text-3xl font-black text-white tracking-tight leading-tight">
                    現在のKPI実績に基づき、
                    <br />
                    <span className="text-indigo-400 italic">4社の投資家</span>
                    が貴社に強い関心を持つ可能性があります。
                  </h3>
                  <p className="text-slate-400 text-sm font-bold mt-4 leading-relaxed">
                    Cockpitに蓄積された「監査済み財務データ」と「成長率」が、特定VCの投資基準（シリーズA/SaaS）に合致しています。
                    TrustPassを通じて打診することで、アポ承諾率の向上が見込めます。
                  </p>
                </div>
                <div className="flex gap-4 pt-4 text-left">
                  <button
                    onClick={() => navigate('/issue-detail/ISS-001')}
                    className="px-6 py-3 bg-white text-slate-900 text-[11px] font-black uppercase rounded-2xl hover:bg-indigo-50 transition-all shadow-xl"
                  >
                    調達シミュレーションを確認
                  </button>
                </div>
              </div>
            </section>

            {/* 検索・フィルタバー */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm text-left">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="投資家名、投資先、領域で検索..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl text-[10px] font-black uppercase outline-none min-w-[120px]"
                >
                  <option value="ALL">全てのタイプ</option>
                  <option value="VC">VC</option>
                  <option value="CVC">CVC</option>
                  <option value="Angel">エンジェル</option>
                </select>
                <button className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 transition-all">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 投資家カードリスト */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {filteredInvestors.map((inv) => (
                <div
                  key={inv.id}
                  className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden flex flex-col text-left"
                >
                  {/* マッチ度バッジ */}
                  <div className="absolute top-0 right-0 p-6 text-right">
                    <div className="bg-indigo-50 rounded-2xl px-4 py-2 border border-indigo-100">
                      <p className="text-[8px] font-black text-indigo-400 uppercase leading-none mb-1">
                        Match Score
                      </p>
                      <p className="text-xl font-black text-indigo-600 italic leading-none">
                        {inv.matchScore}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 mb-8 text-left">
                    <div
                      className={`w-16 h-16 ${inv.logoColor} rounded-[1.5rem] flex items-center justify-center text-white text-xl font-black shadow-lg`}
                    >
                      {inv.name.charAt(0)}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-black text-slate-900 tracking-tight">
                          {inv.name}
                        </h4>
                        {inv.isTrustPassPartner && (
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-black rounded-lg uppercase">
                          {inv.type}
                        </span>
                        {inv.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-indigo-50 text-indigo-500 text-[9px] font-black rounded-lg uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm font-bold text-slate-500 leading-relaxed mb-8 line-clamp-2 text-left flex-1">
                    {inv.description}
                  </p>

                  <div className="space-y-4 mb-8 text-left">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Target className="w-3 h-3" /> 代表的な投資実績
                    </p>
                    <div className="flex gap-2">
                      {inv.recentInvestments.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-slate-50 text-slate-600 text-[10px] font-bold rounded-xl border border-slate-100 italic"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-6 border-t border-slate-50">
                    <button
                      onClick={() => navigate(`/investor-detail/${inv.id}`)}
                      className="flex-1 py-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2"
                    >
                      詳細を見る <ChevronRight className="w-3 h-3" />
                    </button>
                    <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all group">
                      <Star className="w-4 h-4 group-hover:text-amber-500 group-hover:fill-amber-500 transition-all" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* ページネーション / プレースホルダー */}
            <div className="py-12 text-center text-left">
              <p className="text-slate-400 text-xs font-bold italic uppercase tracking-widest">
                STARTPASS INVESTOR NETWORK (300+ PARTNERS CONNECTED)
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
