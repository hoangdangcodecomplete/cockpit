import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ShieldCheck,
  Link2,
  FileText,
  UploadCloud,
  CheckCircle,
  AlertCircle,
  Loader2,
  Trash2,
  MoreVertical,
  ChevronRight,
  ArrowLeft,
  FileIcon,
  Globe,
  CreditCard,
  Users,
  Zap,
  Search,
  Filter,
  Calendar,
  BarChart3,
  Github,
  Slack,
  Layers,
  Database,
  Layout,
  ClipboardList,
  Package,
  History,
  Plus, // ← ここを追加して修正しました
  Sparkles, // [NEW] Smart Import用のアイコン
  FileSpreadsheet, // [NEW] Smart Import用のアイコン
  ArrowRight, // [NEW] 遷移用アイコン
} from 'lucide-react';

export default function DataSourcesPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // --- カテゴリ別連携データ定義 (ご要望の全SaaSを網羅) ---
  const integrationCategories = [
    {
      id: 'finance',
      label: '財務・決済 (Finance & Payment)',
      items: [
        {
          id: 'freee',
          name: 'freee会計',
          status: 'connected',
          lastSynced: '10分前',
          impact: 'High',
        },
        {
          id: 'upsider',
          name: 'UPSIDER',
          status: 'connected',
          lastSynced: '1時間前',
          impact: 'High',
        },
        { id: 'fricio', name: 'Fricio', status: 'disconnected', impact: 'Mid' },
        {
          id: 'stripe',
          name: 'Stripe',
          status: 'connected',
          lastSynced: '昨日',
          impact: 'High',
        },
      ],
    },
    {
      id: 'sales',
      label: '営業・マーケ (Sales & Marketing)',
      items: [
        {
          id: 'salesforce',
          name: 'Salesforce',
          status: 'disconnected',
          impact: 'High',
        },
        {
          id: 'pipedrive',
          name: 'Pipedrive',
          status: 'connected',
          lastSynced: '3時間前',
          impact: 'Mid',
        },
        {
          id: 'ga4',
          name: 'Google Analytics',
          status: 'connected',
          lastSynced: '1時間前',
          impact: 'Mid',
        },
        {
          id: 'smaregi',
          name: 'スマレジ',
          status: 'disconnected',
          impact: 'Mid',
        },
        {
          id: 'airregi',
          name: 'エアレジ',
          status: 'disconnected',
          impact: 'Mid',
        },
      ],
    },
    {
      id: 'hr_ops',
      label: '組織・オペレーション (HR & Ops)',
      items: [
        {
          id: 'smarthr',
          name: 'SmartHR',
          status: 'connected',
          lastSynced: '2日前',
          impact: 'High',
        },
        {
          id: 'gcal',
          name: 'Google カレンダー',
          status: 'connected',
          lastSynced: 'リアルタイム',
          impact: 'Low',
        },
        {
          id: 'slack',
          name: 'Slack',
          status: 'connected',
          lastSynced: '10分前',
          impact: 'Mid',
        },
      ],
    },
    {
      id: 'product_dev',
      label: '開発・ドキュメント (Product & Docs)',
      items: [
        { id: 'github', name: 'GitHub', status: 'disconnected', impact: 'Mid' },
        { id: 'figma', name: 'Figma', status: 'disconnected', impact: 'Low' },
        {
          id: 'asana',
          name: 'Asana',
          status: 'connected',
          lastSynced: '5時間前',
          impact: 'Mid',
        },
        {
          id: 'notion',
          name: 'Notion',
          status: 'connected',
          lastSynced: '昨日',
          impact: 'High',
        },
      ],
    },
  ];

  // --- 個別カードコンポーネント ---
  const IntegrationCard = ({ item }) => {
    const isConnected = item.status === 'connected';
    return (
      <div
        className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
          isConnected
            ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
            : 'bg-slate-50 border-slate-100 opacity-70 hover:opacity-100'
        }`}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${
                isConnected
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'bg-white text-slate-400'
              }`}
            >
              {item.name.charAt(0)}
            </div>
            <div className="text-left">
              <p className="text-[11px] font-black text-slate-900 leading-tight">
                {item.name}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    isConnected
                      ? 'bg-emerald-500 animate-pulse'
                      : 'bg-slate-300'
                  }`}
                />
                <span className="text-[8px] font-black uppercase text-slate-400">
                  {isConnected ? 'Connected' : 'Not Linked'}
                </span>
              </div>
            </div>
          </div>
          <button className="text-slate-300 hover:text-slate-600 transition-colors">
            <MoreVertical size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="text-left">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-tighter">
              AI Impact
            </p>
            <div className="flex gap-0.5">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-1 rounded-full ${
                    i <
                    (item.impact === 'High' ? 3 : item.impact === 'Mid' ? 2 : 1)
                      ? 'bg-indigo-400'
                      : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>
          {isConnected ? (
            <span className="text-[8px] font-bold text-slate-400 italic">
              Sync: {item.lastSynced}
            </span>
          ) : (
            <button className="px-3 py-1 bg-white border border-slate-200 text-slate-900 text-[9px] font-black uppercase rounded-lg hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm">
              Link
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-[#f8fbff] font-sans text-slate-900 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden relative text-left">
        {/* --- ヘッダー --- */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-slate-50 rounded-full"
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="text-sm font-black text-slate-900 uppercase tracking-tighter italic">
              Data Integrations
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />
              <input
                type="text"
                placeholder="Search SaaS..."
                className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-xl text-xs font-bold w-64 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-600 transition-all shadow-lg active:scale-95">
              <Plus size={14} /> Custom API
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-10 scrollbar-hide">
          {/* 上部ステータスサマリー */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={60} />
              </div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">
                Data Coverage
              </p>
              <h3 className="text-3xl font-black italic tracking-tighter">
                72%
              </h3>
              <p className="text-[11px] text-slate-400 mt-2 font-medium leading-relaxed">
                Salesforceを連携すると、シリーズA準備スコアが+12pt向上します。
              </p>
            </div>
            <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-inner shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Security Status
                </p>
                <p className="text-sm font-black text-slate-800 leading-tight">
                  ISO27001 / SOC2 Type2
                </p>
              </div>
            </div>
            <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-inner shrink-0">
                <History size={24} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Last Full Sync
                </p>
                <p className="text-sm font-black text-slate-800 leading-tight">
                  2025.12.25 09:00
                </p>
              </div>
            </div>
          </section>

          {/* [NEW] Smart Import Section (Recommended) */}
          <section className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2.5rem] p-1 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="bg-[#0B1120] rounded-[2.3rem] p-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <FileSpreadsheet size={40} />
                </div>
                <div className="text-left space-y-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-black italic tracking-tighter uppercase">
                      Smart Import
                    </h3>
                    <span className="px-3 py-1 bg-emerald-500 text-white text-[9px] font-black uppercase rounded-full tracking-widest animate-pulse">
                      Beta
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-400 max-w-lg leading-relaxed">
                    独自フォーマットのExcelやCSVをアップロードするだけで、AIが構造を解析し、KPIマスタへ自動統合します。
                    <br />
                    <span className="text-indigo-400 text-xs mt-1 block">
                      ※ Human-in-the-Loop
                      検証フローにより、データの正確性を担保します。
                    </span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/settings/integrations/import')}
                className="px-8 py-4 bg-white text-slate-900 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-indigo-50 hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-3 shrink-0"
              >
                <Sparkles size={16} className="text-indigo-600" />
                Start AI Import
                <ArrowRight size={16} />
              </button>
            </div>
          </section>

          {/* カテゴリ別SaaSリスト */}
          <div className="space-y-12">
            {integrationCategories.map((cat) => (
              <section key={cat.id} className="space-y-4">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-1 h-4 bg-indigo-500 rounded-full" />
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] italic">
                    {cat.label}
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {cat.items
                    .filter((item) =>
                      item.name.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((item) => (
                      <IntegrationCard key={item.id} item={item} />
                    ))}
                </div>
              </section>
            ))}
          </div>

          {/* ドキュメントアップロード (Legacy Manual Upload) */}
          <section className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-xl text-slate-900">
                <FileText size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest italic">
                Manual Document Upload (Legacy)
              </h3>
            </div>

            <div
              className="border-2 border-dashed border-slate-200 rounded-[2rem] p-12 bg-[#F8FAFC] flex flex-col items-center gap-4 group hover:bg-white hover:border-indigo-400 transition-all cursor-pointer"
              onClick={() =>
                alert(
                  'レガシーアップローダーは現在 Smart Import に統合されています。上の「Start AI Import」をご利用ください。'
                )
              }
            >
              <div className="w-16 h-16 bg-white rounded-3xl shadow-md flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
                <UploadCloud size={32} />
              </div>
              <div className="text-center">
                <p className="text-sm font-black text-slate-900">
                  事業計画書・決算書をアップロード
                </p>
                <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest italic">
                  V1 AI will analyze unstructured files
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
