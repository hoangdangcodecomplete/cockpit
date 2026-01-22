import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  BrainCircuit,
  BarChart3,
  Gift,
  Lock,
  Menu,
  X,
  Sparkles,
  Scale,
  ArrowUpRight,
  Search,
  Bell,
  Settings,
  MoreHorizontal,
  Building2,
  Eye,
  LineChart,
  LayoutDashboard,
  FileText,
  Filter,
  Globe,
  Database,
  Cloud,
  CreditCard,
  AlertTriangle,
  Clock, // ← ここを追加しました
} from 'lucide-react';

// --- カスタムスタイル・アニメーション定義 ---
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap');
    body { font-family: 'Inter', 'Noto Sans JP', sans-serif; }
    
    .bg-grid-slate-900 {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(15 23 42 / 0.04)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
    }
    
    @keyframes float-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
    
    @keyframes fade-in-up {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }

    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
      50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
    }
    .animate-pulse-glow { animation: pulse-glow 3s infinite; }

    @keyframes flow-right {
      0% { background-position: 0% 50%; }
      100% { background-position: 100% 50%; }
    }
    .animate-flow {
      background-size: 200% 200%;
      animation: flow-right 3s linear infinite;
    }
  `}</style>
);

// --- UI Mockup: Cockpit Dashboard (Hero用) ---
const CockpitDashboardMockup = () => (
  <div className="bg-gray-50 rounded-xl overflow-hidden shadow-2xl border border-gray-200 font-sans text-left relative z-10 w-full max-w-5xl mx-auto">
    {/* Header */}
    <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-teal-600 p-1 rounded">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-800 text-base">
            StartPass <span className="text-teal-600">Cockpit</span>
          </span>
        </div>
        <div className="hidden md:flex gap-1">
          <span className="px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-bold rounded-md">
            ダッシュボード
          </span>
          <span className="px-3 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-50 rounded-md">
            財務・予実
          </span>
          <span className="px-3 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-50 rounded-md">
            組織・HR分析
          </span>
          <span className="px-3 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-50 rounded-md">
            特典一覧
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2 text-[10px] text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{' '}
            freee
          </span>
          <span className="w-px h-3 bg-gray-300"></span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{' '}
            Stripe
          </span>
          <span className="w-px h-3 bg-gray-300"></span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{' '}
            SmartHR
          </span>
        </div>
        <Bell className="w-5 h-5 text-gray-400" />
        <Settings className="w-5 h-5 text-gray-400" />
      </div>
    </div>

    {/* Body */}
    <div className="p-6 space-y-6 bg-[#F8FAFC]">
      {/* AI Briefing */}
      <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-purple-600"></div>
        <div className="flex gap-5">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
              <BrainCircuit className="w-7 h-7 text-indigo-600" />
            </div>
            <div className="mt-1.5 text-[9px] font-bold text-indigo-400 text-center uppercase tracking-widest bg-white border border-indigo-100 rounded px-1">
              Gemini 1.5
            </div>
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-gray-900">
                AI Executive Briefing
              </h3>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> 12/18 09:00 生成
              </span>
            </div>
            <div className="text-sm space-y-2 leading-relaxed">
              <p className="text-gray-700">
                <span className="font-bold text-teal-600">【成果】</span>{' '}
                先月はStripe経由のMRRが目標比105%で着地し、過去最高益を更新。主な要因はEnterpriseプランの契約増です。
              </p>
              <p className="text-gray-700">
                <span className="font-bold text-amber-600">【リスク】</span>{' '}
                一方で、freee上の広告宣伝費が急増したため、LTV/CACが「2.1x」まで低下しています（注意信号
                ⚠️）。
              </p>
            </div>
            <div className="mt-3 bg-indigo-50 p-3 rounded-xl border border-indigo-100/50 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-indigo-800">
                    今週のアクション提言:
                  </span>
                </div>
                <p className="text-xs text-indigo-900/80">
                  Runwayが10ヶ月を切りました。シリーズAに向けた資料作成(Google
                  Drive)を今週中に開始することを推奨します。
                </p>
              </div>
              <button className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-md flex items-center gap-1 flex-shrink-0">
                タスクを開始する (TrustPass) <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden group hover:border-teal-200 transition">
          <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2">
            COMPANY HEALTH
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-3xl font-bold text-gray-900">78</span>
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded mb-1">
              +2pt ↗
            </span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-teal-500 w-[78%] rounded-full"></div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden group hover:border-blue-200 transition">
          <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2 flex items-center gap-1">
            RUNWAY <Lock className="w-3 h-3" />
          </div>
          <div className="flex items-end gap-2 mb-1">
            <span className="text-3xl font-bold text-gray-900">14.2</span>
            <span className="text-xs font-medium text-gray-500 mb-1">ヶ月</span>
          </div>
          <p className="text-[10px] text-gray-400">
            Cash: 4500万 (Burn: 310万/mo)
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden group hover:border-cyan-200 transition">
          <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2 flex items-center gap-1">
            MRR GROWTH <TrendingUp className="w-3 h-3" />
          </div>
          <div className="flex items-end gap-2 mb-1">
            <span className="text-3xl font-bold text-gray-900">125</span>
            <span className="text-xs font-medium text-gray-900 mb-1">万</span>
            <span className="text-xs font-bold text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded mb-1">
              +12.5% ↗
            </span>
          </div>
          <p className="text-[10px] text-gray-400">MoM Growth Rate</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden group hover:border-purple-200 transition">
          <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2 flex items-center gap-1">
            EMPLOYEES <Users className="w-3 h-3" />
          </div>
          <div className="flex items-end gap-2 mb-1">
            <span className="text-3xl font-bold text-gray-900">18</span>
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded mb-1">
              +3名 予定
            </span>
          </div>
          <p className="text-[10px] text-gray-400">Full-time employees</p>
        </div>
      </div>

      {/* Finance Chart Area (Partial) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm h-40">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gray-100 rounded-md">
                <Zap className="w-4 h-4 text-gray-500" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Finance / Cashflow
              </span>
            </div>
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded font-bold">
              UPSIDER速報反映
            </span>
          </div>
          <div className="flex items-end gap-2 h-20 px-2 pb-2 mt-4">
            {[30, 45, 35, 60, 50, 75].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-teal-500 rounded-t-sm opacity-80"
                style={{ height: `${h}%` }}
              ></div>
            ))}
            {[20, 35, 45, 40, 55, 40].map((h, i) => (
              <div
                key={`exp-${i}`}
                className="flex-1 bg-red-400 rounded-t-sm opacity-80 -ml-12 mix-blend-multiply"
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm h-40">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gray-100 rounded-md">
                <Users className="w-4 h-4 text-gray-500" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                SaaS Metrics
              </span>
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xs text-gray-400">Revenue Churn Rate</p>
            <p className="text-3xl font-bold text-gray-900">0.8%</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- UI Mockup: Benefits List (The Math用) ---
const BenefitsUiMockup = () => {
  const benefits = [
    {
      title: 'AWS Activate',
      sub: '最大 $5,000 分のクレジット',
      icon: <Globe className="w-8 h-8 text-orange-500" />,
      tag: 'infra',
      tagLabel: 'インフラ・開発',
      color: 'border-l-4 border-l-orange-500',
    },
    {
      title: 'HubSpot',
      sub: '90% OFF（最大6ヶ月）',
      icon: <Database className="w-8 h-8 text-orange-600" />,
      tag: 'sales',
      tagLabel: 'マーケティング',
      color: 'border-l-4 border-l-orange-600',
    },
    {
      title: 'Notion',
      sub: '6ヶ月間無料',
      icon: <FileText className="w-8 h-8 text-gray-700" />,
      tag: 'backoffice',
      tagLabel: 'バックオフィス',
      color: 'border-l-4 border-l-gray-700',
    },
    {
      title: 'Stripe',
      sub: '手数料割引',
      icon: <CreditCard className="w-8 h-8 text-indigo-600" />,
      tag: 'backoffice',
      tagLabel: 'バックオフィス',
      color: 'border-l-4 border-l-indigo-600',
    },
  ];

  return (
    <div className="bg-[#F8FAFC] rounded-xl overflow-hidden shadow-xl border border-gray-200 font-sans w-full max-w-2xl mx-auto transform hover:scale-[1.02] transition duration-500">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <Gift className="w-5 h-5 text-teal-600" /> 特典・アセットを探す
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          StartPass会員限定の特別オファー。AIがあなたの会社に最適な特典を提案します。
        </p>
      </div>

      {/* Search & Filter Mock */}
      <div className="px-6 py-3 bg-white border-b border-gray-100 flex gap-2 overflow-hidden">
        <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2 flex items-center text-gray-400 text-xs">
          <Search className="w-3 h-3 mr-2" /> 特典名、サービス名で検索...
        </div>
        <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap">
          すべて
        </div>
        <div className="border border-gray-200 px-3 py-2 rounded-lg text-xs text-gray-600 whitespace-nowrap">
          インフラ・開発
        </div>
        <div className="border border-gray-200 px-3 py-2 rounded-lg text-xs text-gray-600 whitespace-nowrap">
          バックオフィス
        </div>
      </div>

      <div className="p-6 bg-indigo-50/50">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <h4 className="text-sm font-bold text-gray-900">
            AIがあなたに推奨する特典
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className={`bg-white p-4 rounded-xl shadow-sm border border-gray-100 ${b.color} relative overflow-hidden group hover:shadow-md transition`}
            >
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-gray-100 text-[10px] text-gray-500 rounded-full">
                {b.tagLabel}
              </div>
              <div className="mb-3 mt-1 bg-gray-50 w-12 h-12 rounded-lg flex items-center justify-center">
                {b.icon}
              </div>
              <h5 className="font-bold text-gray-900 text-sm mb-1">
                {b.title}
              </h5>
              <p className="text-green-600 font-bold text-xs mb-3">{b.sub}</p>
              <div className="text-[10px] text-indigo-600 font-medium flex items-center gap-1 group-hover:underline">
                詳細を見る <ArrowRight className="w-2.5 h-2.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- UI Mockup: TrustPass Task Detail (Solution用) ---
const TrustPassUiMockup = () => (
  <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 font-sans w-full transform rotate-1 hover:rotate-0 transition duration-500">
    {/* Header Mock */}
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
      <ArrowRight className="w-4 h-4 text-gray-400 rotate-180" />
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span>解析完了</span> <ArrowRight className="w-3 h-3" />
        <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
          プラン選択
        </span>{' '}
        <ArrowRight className="w-3 h-3" />
        <span>発注</span>
      </div>
    </div>

    <div className="p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded mb-2 border border-green-100">
          <Sparkles className="w-3 h-3" /> AI DRAFT GENERATED
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          実行プランを選択してください
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          AIがタスク要件を構造化しました。最適な方法で発注しましょう。
        </p>
      </div>

      {/* Main Card (BPO) */}
      <div className="bg-white border-2 border-indigo-100 rounded-2xl p-6 shadow-lg relative overflow-hidden group hover:border-indigo-300 transition-colors">
        {/* Recommended Badge */}
        <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm">
          推奨プラン
        </div>
        {/* Top Highlight Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-purple-400"></div>

        <div className="flex gap-4 mb-4">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-600">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">
              StartPass事務局にお任せ (BPO)
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              面倒な募集・選定は不要。
              <br />
              StartPass事務局スタッフが要件定義から実行までを代行、または最適な専門家をアテンドします。
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-[10px] font-bold rounded border border-purple-100">
            <Clock className="w-3 h-3" /> 3時間以内の応答保証
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-[10px] font-bold rounded border border-purple-100">
            <ShieldCheck className="w-3 h-3" /> StartPass品質保証
          </span>
        </div>

        <div className="bg-slate-50 rounded-lg p-3 mb-6 flex items-center gap-3 border border-slate-100">
          <div className="w-1 h-8 bg-slate-800 rounded-full"></div>
          <div>
            <div className="text-[10px] font-bold text-slate-500">料金目安</div>
            <div className="text-sm font-bold text-slate-800">
              定型タスク ¥1,000〜{' '}
              <span className="text-[10px] font-normal text-slate-500">
                / 非定型はお見積り(無料)
              </span>
            </div>
          </div>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-purple-700 transition flex items-center justify-center gap-2">
          事務局に依頼する{' '}
          <span className="text-[10px] font-normal bg-white/20 px-1.5 rounded">
            優先対応
          </span>{' '}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="text-center my-6 relative">
        <span className="bg-[#F8FAFC] px-3 text-xs text-gray-400 relative z-10">
          または
        </span>
        <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200 -z-0"></div>
      </div>

      {/* Secondary Card (Marketplace) */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 opacity-75 hover:opacity-100 transition cursor-pointer">
        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 border border-gray-100">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-700">
              マーケットプレイスで公募する
            </h4>
            <p className="text-[10px] text-slate-500 mt-0.5">
              予算を抑えたい場合や、特定のエキスパートを指名したい場合に
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- UI Mockup: Horizon DD Room (Vision用) ---
const HorizonUiMockup = () => (
  <div className="bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-700 flex font-sans text-left h-[450px]">
    {/* Sidebar */}
    <div className="w-16 md:w-48 bg-slate-900 text-slate-400 flex flex-col border-r border-slate-800 flex-shrink-0">
      <div className="h-14 flex items-center px-4 md:px-6 border-b border-slate-800">
        <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-xs">
          S
        </div>
        <span className="ml-2 text-white font-bold text-sm hidden md:block">
          StartPass
        </span>
      </div>
      <div className="p-3 space-y-1">
        {[
          { icon: LayoutDashboard, label: 'ホーム', active: false },
          { icon: Search, label: '投資家検索', active: false },
          { icon: BrainCircuit, label: 'AIマッチング', active: false },
          { icon: FileText, label: 'DDルーム', active: true },
        ].map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
              item.active ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'
            }`}
          >
            <item.icon className="w-4 h-4" />
            <span className="text-xs font-medium hidden md:block">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
    {/* Content */}
    <div className="flex-1 bg-gray-50 flex flex-col min-w-0">
      <div className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6">
        <div className="text-sm text-gray-500">
          ワークスペース /{' '}
          <span className="text-gray-900 font-medium">Dynamic DD Room</span>
        </div>
      </div>
      <div className="p-6 overflow-hidden">
        {/* Company Card */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex justify-between">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                StartPass Inc.
              </h2>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                <span>Series A</span> • <span>SaaS</span> •{' '}
                <span className="text-green-600 font-bold flex items-center">
                  <ShieldCheck className="w-3 h-3 mr-1" /> TrustPass Verified
                </span>
              </div>
            </div>
          </div>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold h-fit">
            オファーを検討
          </button>
        </div>
        <div className="flex gap-6 h-full">
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-1">
              Execution Timeline (言行一致ログ)
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              経営陣が宣言したマイルストーンの達成状況とKPIの相関。
            </p>
            {/* Graph area */}
            <div className="w-full h-32 relative border-l border-b border-gray-100">
              <svg
                viewBox="0 0 400 100"
                className="w-full h-full overflow-visible"
              >
                <path
                  d="M0,90 C50,85 150,70 250,30 350,15 400,10"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                />
                <circle cx="50" cy="85" r="4" fill="#1e293b" />
                <circle cx="200" cy="50" r="4" fill="#1e293b" />
                <circle cx="380" cy="12" r="4" fill="#1e293b" />
              </svg>
              <div className="absolute bottom-4 left-10 text-[10px] bg-slate-800 text-white px-1.5 py-0.5 rounded">
                MVP
              </div>
              <div className="absolute top-1/2 left-1/2 text-[10px] bg-slate-800 text-white px-1.5 py-0.5 rounded">
                Pivot
              </div>
              <div className="absolute top-0 right-4 text-[10px] bg-slate-800 text-white px-1.5 py-0.5 rounded">
                黒字化
              </div>
            </div>
            <div className="mt-4 bg-green-50 border border-green-100 rounded-lg p-2 flex gap-2 items-center">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-xs text-green-800 font-bold">
                高信頼性シグナル: 計画実行能力「Aランク」です。
              </span>
            </div>
          </div>
          <div className="w-64 hidden lg:block space-y-4">
            <div className="bg-slate-900 text-white p-4 rounded-xl shadow-lg">
              <div className="text-xs text-slate-400">
                バリュエーション参考値
              </div>
              <div className="text-2xl font-bold mb-2">¥12.5億</div>
              <div className="text-[10px] text-blue-400">
                Revenue Multiple: 12x
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- ヘッダー ---
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-emerald-600 p-1.5 rounded-lg shadow-md group-hover:scale-105 transition-transform">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span
              className={`font-bold text-xl tracking-tight ${
                isScrolled ? 'text-slate-900' : 'text-slate-900 lg:text-white'
              }`}
            >
              StartPass <span className="text-emerald-500">Cockpit</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/features"
              className={`text-sm font-medium transition ${
                isScrolled
                  ? 'text-slate-600 hover:text-emerald-600'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              機能
            </Link>
            <Link
              to="/merits"
              className={`text-sm font-medium transition ${
                isScrolled
                  ? 'text-slate-600 hover:text-emerald-600'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              メリット
            </Link>
            <Link
              to="/pricing"
              className={`text-sm font-medium transition ${
                isScrolled
                  ? 'text-slate-600 hover:text-emerald-600'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              料金
            </Link>
            <Link
              to="/login"
              className={`text-sm font-bold transition ${
                isScrolled
                  ? 'text-slate-900 hover:text-emerald-600'
                  : 'text-white hover:text-emerald-400'
              }`}
            >
              ログイン
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-full transition shadow-lg hover:-translate-y-0.5"
            >
              無料で始める
            </Link>
          </nav>

          <button
            className={`md:hidden p-2 ${
              isScrolled ? 'text-slate-900' : 'text-white'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-4 shadow-xl">
          <Link
            to="/features"
            className="block text-sm font-medium text-slate-600"
          >
            機能
          </Link>
          <Link
            to="/merits"
            className="block text-sm font-medium text-slate-600"
          >
            メリット
          </Link>
          <Link
            to="/pricing"
            className="block text-sm font-medium text-slate-600"
          >
            料金
          </Link>
          <Link to="/login" className="block text-sm font-bold text-slate-900">
            ログイン
          </Link>
        </div>
      )}
    </header>
  );
};

// --- ① Hero Section ---
const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/0f172a/0f172a')] bg-cover opacity-50"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-emerald-400 text-xs font-bold tracking-wide uppercase mb-6 shadow-lg">
            New: AI Executive Cockpit
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-2xl">
            経営課題は、探すな。
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              AIに教われ。
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-medium">
            特典活用でコスト削減。Zero Inputで経営管理。
            <br className="hidden md:block" />
            スタートアップの生存確率を最大化する、AIコックピット。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg font-bold rounded-full transition shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2"
            >
              まずは無料でアカウント作成 <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-xs text-slate-400 mt-2 sm:mt-0 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50">
              ※登録企業の平均コスト削減額：年間240万円
            </p>
          </div>
        </div>

        <div className="mt-20 relative max-w-5xl mx-auto">
          {/* Dashboard Mockup Component */}
          <div className="transform transition-transform hover:scale-[1.01] duration-700 relative z-10">
            <CockpitDashboardMockup />
          </div>

          {/* Decorative Elements around dashboard */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl rotate-12 blur-xl opacity-40 animate-float-slow"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-xl opacity-40 animate-float-slow delay-500"></div>
        </div>
      </div>
    </section>
  );
};

// --- ② The Math Section: Benefits UI Integration ---
const TheMathSection = () => {
  return (
    <section id="math" className="py-24 bg-white overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            「入らないほうが損」なレベルの
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              経済合理性
            </span>
            。
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            月額料金の元は、初日で取れます。数学的に証明されたROIを提供し、
            <br className="hidden md:block" />
            あなたのランウェイを確実に延ばします。
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20">
            {/* Left: Cost */}
            <div className="w-full max-w-xs md:w-1/3 flex-shrink-0">
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl text-center relative overflow-hidden group hover:-translate-y-1 transition duration-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-200"></div>
                <p className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wider">
                  Monthly Cost
                </p>
                <div className="text-4xl font-extrabold text-slate-700 mb-2">
                  ¥29,800
                </div>
                <p className="text-xs text-gray-400 font-medium">/月 (税込)</p>
                <div className="mt-6 text-xs text-gray-400 border-t border-gray-100 pt-4">
                  ランチ数回分の投資で
                  <br />
                  経営チームを雇用
                </div>
              </div>
            </div>

            {/* Center: Arrow/Scale Icon */}
            <div className="flex flex-col items-center justify-center text-gray-300 gap-2">
              <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-gray-200 to-emerald-200 rounded-full"></div>
              <ArrowRight className="w-8 h-8 md:hidden transform rotate-90" />
              <Scale className="w-8 h-8 hidden md:block text-emerald-300" />
            </div>

            {/* Right: Value (Benefits UI) */}
            <div className="w-full md:w-2/3 relative">
              <div className="absolute -top-6 -right-6 bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg z-20 animate-pulse transform rotate-6">
                圧倒的にお得!
              </div>

              {/* Using the Benefits UI Mockup here */}
              <div className="relative transform transition-transform hover:scale-[1.02] duration-500">
                <div className="absolute inset-0 bg-emerald-500 rounded-xl blur-2xl opacity-10"></div>
                <BenefitsUiMockup />

                {/* Overlay Text for Value summary */}
                <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur text-white px-6 py-4 rounded-xl shadow-2xl border border-slate-700 text-right z-30">
                  <div className="text-xs text-slate-400 font-bold uppercase mb-1">
                    Total Value
                  </div>
                  <div className="text-3xl font-bold text-emerald-400">
                    ¥500万+
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ③ Feature Section (Zero Input) ---
const FeatureSection = () => {
  return (
    <section
      id="features"
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm bg-emerald-100/50 px-3 py-1 rounded-full">
            V1: The Cockpit
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            財務データと事業計画書を
            <br />
            連携・アップロードするだけ。
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            経営に必要なデータが集約され、AIがあなたの代わりに24時間365日監視します。
          </p>
        </div>

        {/* New Diagram Style Layout based on image_7.png */}
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 md:gap-0 relative animate-fade-in-up">
          {/* Step 1: Zero Input (Sources) */}
          <div className="flex-1 relative z-10">
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl p-8 h-full relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-center mb-8 relative">
                <div className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  Step 1
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Zero Input (Sources)
                </h3>
                <p className="text-sm text-slate-500 mt-2 font-medium">
                  Automatically 手に入れる
                </p>
              </div>

              <div className="space-y-4 relative">
                {[
                  {
                    name: 'freee',
                    icon: <Cloud className="w-5 h-5" />,
                    color: 'text-blue-500',
                    bgColor: 'bg-blue-50',
                    borderColor: 'border-blue-100',
                  },
                  {
                    name: 'SmartHR',
                    icon: <Users className="w-5 h-5" />,
                    color: 'text-teal-500',
                    bgColor: 'bg-teal-50',
                    borderColor: 'border-teal-100',
                  },
                  {
                    name: 'Stripe',
                    icon: <CreditCard className="w-5 h-5" />,
                    color: 'text-indigo-500',
                    bgColor: 'bg-indigo-50',
                    borderColor: 'border-indigo-100',
                  },
                  {
                    name: 'Other APIs',
                    icon: <Database className="w-5 h-5" />,
                    color: 'text-gray-500',
                    bgColor: 'bg-gray-50',
                    borderColor: 'border-gray-100',
                  },
                ].map((api, i) => (
                  <div
                    key={i}
                    className={`flex items-center p-3 rounded-xl border ${api.borderColor} ${api.bgColor} relative group/card hover:shadow-md transition-all`}
                  >
                    <div className={`mr-3 ${api.color}`}>{api.icon}</div>
                    <span className={`font-bold ${api.color} text-lg`}>
                      {api.name}
                    </span>
                    {/* Flow line from each card */}
                    <div className="absolute right-0 top-1/2 h-1 w-8 bg-gradient-to-r from-transparent to-blue-300 transform translate-x-full hidden md:block opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                  </div>
                ))}
                {/* Bundled Flow Lines (Desktop) */}
                <div className="absolute top-1/2 right-0 transform translate-x-full -translate-y-1/2 hidden md:flex flex-col items-center justify-center h-3/4 w-16 pointer-events-none">
                  <svg
                    className="h-full w-full"
                    viewBox="0 0 64 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0,20 C32,20 32,100 64,100 M0,70 C32,70 32,100 64,100 M0,130 C32,130 32,100 64,100 M0,180 C32,180 32,100 64,100"
                      stroke="url(#flow-gradient)"
                      strokeWidth="4"
                      fill="none"
                      className="animate-flow"
                    />
                    <defs>
                      <linearGradient
                        id="flow-gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#93C5FD" />
                        <stop offset="100%" stopColor="#3B82F6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Connector 1 (Mobile) */}
          <div className="md:hidden flex justify-center py-4">
            <ArrowRight className="w-10 h-10 text-blue-300 transform rotate-90 animate-bounce" />
          </div>

          {/* Step 2: AI Analysis (Brain) */}
          <div className="flex-1 relative z-20 md:-ml-8">
            <div className="bg-white rounded-[2rem] border-2 border-indigo-200 shadow-2xl p-8 h-full relative overflow-hidden group z-20">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              {/* Glowing effect behind the brain */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl animate-pulse-glow"></div>

              <div className="text-center mb-8 relative">
                <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  Step 2
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  AI Analysis (Brain)
                </h3>
                <p className="text-sm text-slate-500 mt-2 font-medium">
                  横断分析 & パターン認識
                </p>
              </div>

              <div className="flex flex-col items-center justify-center relative">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <BrainCircuit className="w-16 h-16 text-white" />
                  {/* Sparkles */}
                  <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-300 animate-pulse" />
                </div>
                <p className="mt-6 text-center font-bold text-indigo-900 bg-white/80 backdrop-blur-sm p-3 rounded-xl border border-indigo-100 shadow-sm relative z-10">
                  売上減 + コスト増 <br />={' '}
                  <span className="text-red-500">資金ショート警告</span>
                </p>
              </div>

              {/* Bundled Flow Lines Out (Desktop) */}
              <div className="absolute top-1/2 right-0 transform translate-x-full -translate-y-1/2 hidden md:flex items-center w-16 pointer-events-none z-[-1]">
                <svg
                  className="w-full"
                  viewBox="0 0 64 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0,10 L64,10"
                    stroke="url(#flow-gradient-out)"
                    strokeWidth="6"
                    markerEnd="url(#arrowhead)"
                    className="animate-flow"
                  />
                  <defs>
                    <linearGradient
                      id="flow-gradient-out"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#A855F7" />
                    </linearGradient>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#A855F7" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          {/* Connector 2 (Mobile) */}
          <div className="md:hidden flex justify-center py-4">
            <ArrowRight className="w-10 h-10 text-purple-300 transform rotate-90 animate-bounce delay-100" />
          </div>

          {/* Step 3: Actionable Alert (Output) */}
          <div className="flex-1 relative z-10 md:-ml-8">
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl p-8 h-full relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-center mb-8 relative">
                <div className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  Step 3
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Actionable Alert (Output)
                </h3>
                <p className="text-sm text-slate-500 mt-2 font-medium">
                  解決策とセットで提示
                </p>
              </div>

              {/* Alert UI Mockup */}
              <div className="relative z-10 transform group-hover:translate-y-1 transition-transform">
                <div className="bg-white rounded-xl border-2 border-red-100 shadow-md overflow-hidden">
                  {/* Browser-like header */}
                  <div className="bg-slate-100 px-3 py-2 flex gap-1.5 border-b border-slate-200">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="p-5 bg-red-50/50">
                    <div className="flex items-start gap-3 mb-4">
                      <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0 animate-pulse" />
                      <div>
                        <h4 className="font-bold text-red-700 text-lg leading-tight">
                          資金ショート予兆:
                        </h4>
                        <p className="font-bold text-slate-900 text-base">
                          3ヶ月後に危険水準
                        </p>
                        <a
                          href="#"
                          className="text-blue-600 text-xs font-bold hover:underline"
                        >
                          (詳細を見る)
                        </a>
                      </div>
                    </div>
                    <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md transition-all hover:shadow-lg">
                      <Users className="w-5 h-5" />
                      <span>
                        V2で専門家に相談する
                        <br />
                        <span className="text-xs font-normal opacity-80">
                          (目安 ¥5,000)
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ④ Solution Section (TrustPass UI Integration) ---
const SolutionSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm bg-indigo-100/50 px-3 py-1 rounded-full">
              V2: The Solution
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-4 mb-8 leading-tight">
              課題が見つかれば、
              <br />
              解決策もそこにある。
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
              アラートが出たら、ボタン一つでStartPass事務局やCFOに相談。
              <br />
              孤独な意思決定は終わりです。StartPassがあなたの頼れる経営チームになります。
            </p>
            <div className="space-y-6">
              {[
                {
                  title: 'StartPass BPO',
                  desc: 'リサーチから実務代行まで、事務局が即座に対応。',
                  icon: ShieldCheck,
                },
                {
                  title: 'Community',
                  desc: '500社以上の先輩経営者の知見とナレッジベース。',
                  icon: Users,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-5 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-[4rem] rotate-6 blur-3xl -z-10"></div>

            {/* Using the new TrustPass UI Mockup here */}
            <TrustPassUiMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ⑤ Vision Section (Horizon UI) ---
const VisionSection = () => {
  return (
    <section className="py-32 bg-slate-900 text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="inline-flex items-center justify-center p-3 bg-purple-500/20 rounded-2xl mb-8 backdrop-blur-sm border border-purple-500/30">
          <Sparkles className="w-8 h-8 text-purple-400" />
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          日々の経営が、
          <br />
          未来の『
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            信用
          </span>
          』になる。
        </h2>
        <p className="text-xl text-slate-300 leading-relaxed mb-16 max-w-3xl mx-auto">
          StartPassで正しく経営データを管理し続けることが、
          <br className="hidden md:block" />
          将来のシリーズA調達やM&Aにおける『最強の信用スコア』になります。
          <br />
          AIがあなたの会社の「未来価値」を算出し、最適な投資家と接続します。
        </p>

        {/* Horizon UI Mockup */}
        <div className="max-w-5xl mx-auto transform hover:scale-[1.01] transition duration-700">
          <HorizonUiMockup />
        </div>

        <div className="mt-16 inline-block px-6 py-3 rounded-full border-2 border-purple-500/30 bg-purple-900/30 text-purple-300 text-sm font-bold backdrop-blur-md tracking-wider uppercase">
          Coming Soon: StartPass Horizon
        </div>
      </div>
    </section>
  );
};

// --- ⑥ Closing CTA ---
const CtaSection = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-800">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\' width=\'32\' height=\'32\' fill=\'none\' stroke=\'rgb(255 255 255 / 0.1)\'%3e%3cpath d=\'M0 .5H31.5V32\'/%3e%3c/svg%3e')] opacity-30"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-10 leading-tight drop-shadow-lg">
          まずは「特典」で元を取り、
          <br />
          AIで「未来」を掴みませんか？
        </h2>
        <div className="flex flex-col items-center gap-6">
          <Link
            to="/register"
            className="group w-full sm:w-auto px-12 py-6 bg-white hover:bg-emerald-50 text-emerald-800 text-2xl font-bold rounded-full transition shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            無料でアカウント作成{' '}
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <p className="text-emerald-100 text-sm font-medium bg-emerald-800/30 px-4 py-2 rounded-full backdrop-blur-sm border border-emerald-500/30">
            <ShieldCheck className="w-4 h-4 inline mr-1" />{' '}
            初期設定は最短3分。クレジットカード登録不要。
          </p>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => (
  <footer className="bg-slate-950 py-16 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="bg-slate-800 p-2 rounded-lg">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl text-white">StartPass</span>
      </div>
      <div className="flex gap-8 text-sm text-slate-400">
        <Link to="/features" className="hover:text-emerald-400 transition">
          機能
        </Link>
        <Link to="/pricing" className="hover:text-emerald-400 transition">
          料金
        </Link>
        <Link to="/benefits" className="hover:text-emerald-400 transition">
          特典
        </Link>
        <Link to="/legal/terms" className="hover:text-emerald-400 transition">
          利用規約
        </Link>
      </div>
      <p className="text-xs text-slate-600">
        &copy; {new Date().getFullYear()} StartPass, Inc.
      </p>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="font-sans antialiased text-slate-900 selection:bg-emerald-500/30 selection:text-emerald-900 bg-white">
      <CustomStyles />
      <Header />
      <main>
        <HeroSection />
        <TheMathSection />
        <FeatureSection />
        <SolutionSection />
        <VisionSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
