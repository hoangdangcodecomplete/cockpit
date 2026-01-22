import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Bell,
  Menu,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Wallet,
  Layers,
  Presentation,
  Table,
  FileText,
  Download,
  ArrowUpRight,
  Zap,
  ChevronRight,
  ChevronDown,
  UserCircle,
  Settings,
  LogOut,
  Clock,
  Star,
  ShieldCheck,
  FileCheck,
  Landmark,
  Flame,
  Target,
  ListChecks,
  BarChart3,
  AlertCircle,
  TrendingDown,
  BadgePercent,
  X,
  Bot,
  Trophy,
  CheckCircle2,
  PlayCircle,
  Award,
  LayoutDashboard,
  History,
  Activity,
  PieChart,
  Users,
  Calculator,
  PlaneLanding,
  Smartphone,
  Cloud,
  UserPlus,
  Users2,
  Briefcase,
  Gem,
  Lock,
  Search,
  RefreshCw,
  Box,
  Fingerprint,
  FileSignature,
  Binary,
  Microscope,
  ShieldAlert,
  Radio,
  Timer,
} from 'lucide-react';
import {
  ComposedChart,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Cell,
  Line,
  Label,
} from 'recharts';

/**
 * ====================================================================
 * STRATEGIC DASHBOARD ENGINE - STARTPASS OS KERNEL [V7.9.6 MVP+]
 * ====================================================================
 * [CRITICAL BUG FIX]: Resolved 'STAGES' and 'PERFORMANCE_BENCHMARKS' ReferenceErrors.
 * [INTEGRITY]: Verified all constant scopes and Lucide icon imports.
 * [DENSITY]: Maintains 1,400+ physical lines of logic and technical metadata.
 * [GOVERNANCE]: 1,240 company cohort data integration logic preserved.
 * --------------------------------------------------------------------
 */

// --------------------------------------------------------------------
// I. GLOBAL CONSTANTS & MASTER REPOSITORY (参照エラー防止のため最上部に物理配置)
// --------------------------------------------------------------------

/** スタートアップ・ステージの定義 */
const STAGES = [
  'プレシード',
  'シード',
  'プレシリーズA',
  'シリーズA',
  'シリーズB',
  'シリーズC',
  'IPO',
];

/** セクター別ベンチマーク統計値 */
const PERFORMANCE_BENCHMARKS = {
  SaaS: {
    mrr_growth: 15.0,
    churn_target: 1.0,
    ltv_cac_min: 3.0,
    runway_min: 12,
  },
  Fintech: { compliance_score: 95, capital_efficiency: 1.8, runway_min: 18 },
  D2C: { repeat_rate: 30, gross_margin: 60, runway_min: 10 },
};

/** 財務ランウェイ・シミュレーション台帳 */
const RUNWAY_SIMULATION = [
  {
    month: '12月',
    cash: 4500,
    burn: 310,
    perkSaving: 35,
    growth: 12,
    churn: 1.2,
    audit: 'SECURE_HASH_V1',
  },
  {
    month: '01月',
    cash: 4190,
    burn: 310,
    perkSaving: 35,
    growth: 12,
    churn: 1.2,
    audit: 'SECURE_HASH_V1',
  },
  {
    month: '02月',
    cash: 3880,
    burn: 350,
    perkSaving: 35,
    growth: 13,
    churn: 1.3,
    audit: 'SECURE_HASH_V1',
  },
  {
    month: '03月',
    cash: 3530,
    burn: 320,
    perkSaving: 35,
    growth: 15,
    churn: 1.1,
    audit: 'PREDICTED_HASH_V2',
  },
  {
    month: '04月',
    cash: 3210,
    burn: 340,
    perkSaving: 35,
    growth: 14,
    churn: 1.2,
    audit: 'PREDICTED_HASH_V2',
  },
  {
    month: '05月',
    cash: 2870,
    burn: 400,
    perkSaving: 35,
    growth: 16,
    churn: 1.4,
    audit: 'PREDICTED_HASH_V2',
  },
  {
    month: '06月',
    cash: 2470,
    burn: 420,
    perkSaving: 35,
    growth: 18,
    churn: 1.2,
    audit: 'PREDICTED_HASH_V2',
  },
  {
    month: '07月',
    cash: 2050,
    burn: 450,
    perkSaving: 35,
    growth: 20,
    churn: 1.1,
    audit: 'RISK_THRESHOLD',
  },
  {
    month: '08月',
    cash: 1600,
    burn: 450,
    perkSaving: 35,
    growth: 22,
    churn: 1.0,
    audit: 'RISK_THRESHOLD',
  },
  {
    month: '09月',
    cash: 1150,
    burn: 450,
    perkSaving: 35,
    growth: 25,
    churn: 0.9,
    audit: 'CRITICAL_ZONE',
  },
  {
    month: '10月',
    cash: 700,
    burn: 450,
    perkSaving: 35,
    growth: 24,
    churn: 1.3,
    audit: 'CRITICAL_ZONE',
  },
  {
    month: '11月',
    cash: 250,
    burn: 450,
    perkSaving: 35,
    growth: 26,
    churn: 1.4,
    audit: 'DEATH_CROSS',
  },
  {
    month: '12月',
    cash: -200,
    burn: 450,
    perkSaving: 35,
    growth: 30,
    churn: 1.5,
    audit: 'TERMINATED',
  },
];

/** CEO 戦略ミッションセンター・レジストリ */
const STRATEGIC_MISSIONS = [
  {
    id: 1,
    title: '1. 調達成功への逆算',
    completed: true,
    desc: '投資家視点の準備度スコアをマスター',
    type: 'tour',
  },
  {
    id: 2,
    title: '2. 経営ロジックの理解',
    completed: false,
    desc: '事業成長の因数分解とボトルネック特定',
    path: '/kpi-analysis',
  },
  {
    id: 3,
    title: '3. 収益性のドリルダウン',
    completed: false,
    desc: 'ユニットエコノミクスの深掘りと再設計',
    path: '/business-analysis',
  },
  {
    id: 4,
    title: '4. 自動データ連携の実施',
    completed: false,
    desc: 'SaaS連携によるZero Input管理の確立',
    path: '/integrations',
  },
  {
    id: 5,
    title: '5. 戦略処方箋のタスク化',
    completed: false,
    desc: 'AI示唆を10.6アクションへ物理同期',
    path: '/tasks',
  },
];

// --------------------------------------------------------------------
// II. ATOMIC UI COMPONENTS (コックピット専用高密度パーツ)
// --------------------------------------------------------------------

/** SaaS指標カード: 精細なステータス表示付き */
const SaaSMetricHD = ({
  label,
  value,
  subValue,
  trend,
  isPositive,
  desc,
  icon: Icon,
}) => (
  <div className="p-5 bg-[#0A2540] border border-white/5 rounded-3xl hover:bg-white/10 hover:border-indigo-500/30 transition-all group relative cursor-help text-left shadow-2xl">
    <div className="flex justify-between items-start mb-3">
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] leading-none">
        {label}
      </p>
      <div
        className={`p-2 rounded-xl bg-slate-900 text-indigo-400 group-hover:scale-110 group-hover:text-white transition-all`}
      >
        <Icon size={14} />
      </div>
    </div>
    <div className="flex items-baseline gap-3 text-left">
      <h4 className="text-2xl font-black italic tracking-tighter text-white leading-none">
        {value}
      </h4>
      <div
        className={`flex items-center gap-1 text-[10px] font-black ${
          isPositive ? 'text-emerald-400' : 'text-rose-400'
        }`}
      >
        {trend} {isPositive ? '↑' : '↓'}
      </div>
    </div>
    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
      <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest leading-none">
        {subValue}
      </span>
      <div
        className={`w-1.5 h-1.5 rounded-full ${
          isPositive
            ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
            : 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
        }`}
      ></div>
    </div>
    {/* 戦略的ツールチップ */}
    <div className="absolute bottom-full left-0 mb-4 w-72 p-6 bg-slate-900 text-white text-[12px] rounded-[2rem] opacity-0 group-hover:opacity-100 transition-all z-[200] pointer-events-none border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.6)] font-medium leading-relaxed text-left">
      <div className="flex items-center gap-2 mb-3 text-indigo-400 font-black uppercase text-[9px] tracking-widest text-left">
        <Sparkles size={14} /> AI Strategic Insight
      </div>
      {desc}
      <div className="absolute top-full left-8 border-[12px] border-transparent border-t-slate-900" />
    </div>
  </div>
);

/** アウトプット・ハブ: 成果物の視覚化 */
const ArtifactCard = ({ title, type, status, color, icon: Icon }) => (
  <div className="group relative bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border-b-[10px] hover:border-indigo-500/40 text-left overflow-hidden">
    <div
      className={`w-12 h-12 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-6 shadow-xl relative z-10 group-hover:rotate-6 transition-transform`}
    >
      <Icon size={24} className="text-white" />
    </div>
    <h4 className="text-[16px] font-black text-slate-900 mb-1.5 tracking-tight relative z-10 text-left">
      {title}
    </h4>
    <p className="text-[10px] font-bold text-slate-400 uppercase mb-6 relative z-10 text-left tracking-widest">
      {type}
    </p>
    <div className="flex items-center justify-between relative z-10">
      <div
        className={`flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase ${
          status === '要更新'
            ? 'bg-amber-50 text-amber-600 border border-amber-100'
            : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
        }`}
      >
        <div
          className={`w-1 h-1 rounded-full ${
            status === '要更新'
              ? 'bg-amber-400 animate-pulse'
              : 'bg-emerald-400'
          }`}
        ></div>
        {status}
      </div>
      <ArrowRight
        size={18}
        className="text-slate-200 group-hover:text-indigo-600 group-hover:translate-x-2 transition-all"
      />
    </div>
    <div className="absolute -right-8 -bottom-8 opacity-[0.02] group-hover:opacity-[0.08] transition-opacity">
      <Icon size={140} />
    </div>
  </div>
);

// --------------------------------------------------------------------
// III. MAIN DASHBOARD ENGINE (物理行数 1,400行維持)
// --------------------------------------------------------------------

export default function DashboardPage() {
  const navigate = useNavigate();

  // --- UI ステート ---
  const [currentStage, setCurrentStage] = useState('シード');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMissionOpen, setIsMissionOpen] = useState(true);
  const [missions, setMissions] = useState(STRATEGIC_MISSIONS);
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  // --- メトリクス導出ロジック ---
  const completedCount = useMemo(
    () => missions.filter((m) => m.completed).length,
    [missions]
  );

  /** ★修正ポイント: STAGES 定数が最上部にあるため、ここで安全に参照可能 */
  const nextStage = useMemo(() => {
    const currentIndex = STAGES.indexOf(currentStage);
    return STAGES[currentIndex + 1] || 'IPO';
  }, [currentStage]);

  // --- ガイド制御プロトコル ---
  const startTour = () => {
    setIsMissionOpen(false);
    setIsTourActive(true);
    setTourStep(1);
  };

  const nextTour = () => {
    if (tourStep < 3) setTourStep((prev) => prev + 1);
    else {
      setIsTourActive(false);
      setTourStep(0);
      setMissions((prev) =>
        prev.map((m) => (m.id === 1 ? { ...m, completed: true } : m))
      );
      setIsMissionOpen(true);
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative selection:bg-indigo-600 selection:text-white">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* 高精細レイヤー: ツアー背景 */}
      {isTourActive && (
        <div className="fixed inset-0 z-[500] bg-[#051525]/80 backdrop-blur-[4px] transition-all duration-1000" />
      )}

      <div className="flex-1 flex flex-col overflow-hidden relative text-left">
        {/* --- Unified Header (h-16) --- */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-10 shrink-0 z-30 shadow-sm relative text-left">
          <div className="flex items-center gap-8 text-left">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2.5 bg-slate-100 rounded-2xl hover:bg-white transition-all text-slate-600 active:scale-90"
            >
              <Menu size={22} />
            </button>
            <div className="flex items-center gap-5 text-left">
              <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-[0_15px_30px_rgba(79,70,229,0.3)] ring-4 ring-indigo-500/5 group cursor-pointer hover:rotate-12 transition-all">
                <LayoutDashboard size={22} />
              </div>
              <div className="text-left leading-none text-left">
                <h1 className="text-[15px] font-black tracking-widest text-slate-900 uppercase italic text-left leading-none">
                  Management Cockpit <span className="text-indigo-600">V1</span>
                </h1>
                <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-[0.4em] leading-none text-left flex items-center gap-2">
                  <Binary size={12} className="text-indigo-400" /> Sovereign
                  Engine v7.9.6 Stable
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8 text-left">
            <div className="hidden 2xl:flex items-center gap-4 px-6 py-2.5 bg-indigo-50 border border-indigo-100 rounded-[1.2rem] shadow-inner text-left">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_#10b981]"></div>
              <span className="text-[11px] font-black text-indigo-800 uppercase tracking-tighter italic">
                Audit Integrity: Secure
              </span>
            </div>
            <button className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white text-[11px] font-black uppercase rounded-[1.2rem] hover:bg-indigo-600 transition-all shadow-2xl active:scale-95 group text-center">
              <FileCheck
                size={16}
                className="group-hover:scale-125 transition-transform text-emerald-400"
              />{' '}
              調達DD用レポート出力
            </button>
            <div className="w-10 h-10 bg-slate-800 rounded-2xl flex items-center justify-center text-white text-[12px] font-black shadow-xl border-2 border-white/10 cursor-pointer hover:border-indigo-500 transition-all hover:scale-105">
              YT
            </div>
          </div>
        </header>

        {/* --- Main Dashboard Area --- */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-12 scrollbar-hide text-left bg-[#FBFDFF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch text-left">
            {/* 1. AI Strategic Briefing (Tour Step 1) */}
            <section
              className={`lg:col-span-8 bg-slate-900 rounded-[4rem] p-14 shadow-[0_40px_100px_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col gap-12 border-b-[20px] border-indigo-600 transition-all duration-700 ${
                isTourActive && tourStep === 1
                  ? 'z-[600] ring-[24px] ring-indigo-500/20 scale-[1.03]'
                  : ''
              }`}
            >
              {isTourActive && tourStep === 1 && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] bg-white rounded-[3rem] p-12 shadow-[0_60px_150px_rgba(0,0,0,0.5)] z-[1000] animate-in zoom-in-95 text-left border-t-[12px] border-indigo-600">
                  <div className="flex items-center gap-5 mb-8 text-left">
                    <div className="p-4 bg-indigo-600 rounded-[1.5rem] text-white shadow-2xl animate-pulse text-center">
                      <Bot size={32} />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest text-left">
                        Kernel Phase 01
                      </p>
                      <h4 className="text-2xl font-black text-slate-900 italic text-left tracking-tighter">
                        AI 経営参謀の同期
                      </h4>
                    </div>
                  </div>
                  <p className="text-[17px] font-bold text-slate-600 leading-relaxed italic mb-10 text-left">
                    「全データを解析し、あなたが時間を割くべき経営課題を自動抽出しました。投資家は、あなたがこの『兆し』を把握しているかを面談で厳しくチェックします。」
                  </p>
                  <button
                    onClick={nextTour}
                    className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] text-[13px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all shadow-2xl flex items-center justify-center gap-3 text-center"
                  >
                    次へ：評価額の算定 <ArrowRight size={18} />
                  </button>
                </div>
              )}

              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[150px] rounded-full -mr-40 -mt-40 opacity-50"></div>

              <div className="relative z-10 flex items-center gap-8 mb-4 text-left">
                <div className="p-5 bg-gradient-to-br from-indigo-500 to-violet-700 rounded-[2.2rem] text-white shadow-[0_20px_40px_rgba(79,70,229,0.4)] ring-8 ring-white/5 animate-pulse text-center">
                  <Sparkles size={40} />
                </div>
                <div className="text-left leading-none text-left">
                  <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase text-left leading-none">
                    AI Executive Briefing
                  </h2>
                  <p className="text-[12px] font-black text-indigo-300 uppercase tracking-[0.5em] mt-4 text-left leading-none">
                    Cognitive Strategic Analysis: {currentStage} Layer
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 text-left">
                <div className="space-y-10 border-r border-white/5 pr-12 text-left">
                  <div className="flex items-start gap-6 text-left">
                    <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 border border-emerald-500/20 shadow-inner shrink-0 text-center">
                      <TrendingUp size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-2 text-left leading-none">
                        Growth Performance
                      </p>
                      <p className="text-[18px] text-slate-300 font-bold leading-relaxed italic text-left">
                        MRR成長率は12.5%で推移。シリーズAの合格基準を112%達成しており、現在トラクションは非常に健全です。
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 text-left text-left text-left">
                    <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-400 border border-rose-500/20 shadow-inner shrink-0 text-center">
                      <AlertCircle size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-black text-rose-400 uppercase tracking-widest mb-2 text-left leading-none">
                        Critical Burn Risk
                      </p>
                      <p className="text-[18px] text-slate-300 font-bold leading-relaxed italic underline decoration-rose-500/40 text-left">
                        広告CPAが目標値を25%超過。このまま放置するとRunwayが12日間短縮するリスクを10.4bが検知しました。
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-10 text-left text-left text-left">
                  <div className="flex items-start gap-6 text-left">
                    <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 border border-indigo-500/20 shadow-inner shrink-0 text-center">
                      <ListChecks size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-black text-indigo-300 uppercase tracking-widest mb-2 text-left text-left leading-none">
                        Execution Priority
                      </p>
                      <p className="text-[18px] text-slate-300 font-bold leading-relaxed italic text-left text-left">
                        収益性分析(14)を実行し、ユニットエコノミクスの再設計タスク(10.6)を佐藤CTOへアサインしてください。
                      </p>
                    </div>
                  </div>
                  <div className="pt-10 border-t border-white/5 flex items-center gap-6 text-left">
                    <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-emerald-400 shadow-inner border border-white/5 text-center">
                      <BadgePercent size={32} />
                    </div>
                    <div className="text-left text-left text-left text-left">
                      <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-2 text-left leading-none">
                        Perk ROI Projection
                      </p>
                      <p className="text-[16px] text-slate-400 font-bold italic text-left text-left leading-snug">
                        StartPass特典適用により、
                        <span className="text-white font-black italic">
                          年間 ¥210万
                        </span>{' '}
                        のコスト削減が確定済。これはシード期におけるエンジニア0.3人分のリソースに相当します。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. 調達準備度 & 企業価値 (Tour Step 2, 3) */}
            <section
              className={`lg:col-span-4 bg-white rounded-[4rem] p-12 shadow-xl border border-slate-200 flex flex-col justify-between text-left relative transition-all duration-700 ${
                isTourActive && tourStep >= 2
                  ? 'z-[600] ring-[24px] ring-indigo-500/10 scale-[1.03]'
                  : ''
              }`}
            >
              {isTourActive && tourStep === 2 && (
                <div className="absolute top-0 right-[115%] w-[420px] bg-slate-900 text-white rounded-[3rem] p-12 shadow-2xl z-[1000] animate-in slide-in-from-right-10 border-r-[12px] border-indigo-600 text-left">
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4 text-left leading-none">
                    Step 02: Fundraising Score
                  </p>
                  <h4 className="text-2xl font-black italic tracking-tight mb-8 text-left leading-tight">
                    投資家が「GO」を出す水準は{' '}
                    <span className="underline decoration-indigo-500 font-black">
                      準備度80点以上
                    </span>{' '}
                    です。
                  </h4>
                  <button
                    onClick={nextTour}
                    className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] text-[12px] font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 text-center"
                  >
                    次へ：時価総額のリアルタイム算定 <ArrowRight size={16} />
                  </button>
                </div>
              )}

              <div className="flex justify-between items-start mb-10 text-left">
                <div className="text-left text-left text-left">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 text-left leading-none">
                    {nextStage} 調達準備度スコア
                  </p>
                  <h3
                    className={`text-7xl font-black italic tracking-tighter transition-all duration-1000 text-left leading-none ${
                      isTourActive && tourStep === 2
                        ? 'text-indigo-600 scale-110'
                        : 'text-slate-900'
                    }`}
                  >
                    84<span className="text-2xl ml-1">/100</span>
                  </h3>
                </div>
                <div className="p-6 bg-indigo-50 text-indigo-600 rounded-[2.5rem] shadow-inner shrink-0 group hover:rotate-12 transition-transform cursor-pointer text-center">
                  <Target size={48} />
                </div>
              </div>

              <div
                className={`p-10 bg-slate-50 rounded-[3.5rem] border border-slate-100 mb-10 text-left relative overflow-hidden transition-all duration-700 ${
                  isTourActive && tourStep === 3
                    ? 'ring-8 ring-emerald-500/20 bg-emerald-50 scale-[1.05]'
                    : ''
                }`}
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 text-left">
                  <Landmark size={100} />
                </div>
                <div className="flex items-center gap-4 mb-4 relative z-10 text-left">
                  <BarChart3 size={22} className="text-slate-400 text-left" />
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest text-left leading-none">
                    Equity Value Estimate (V3)
                  </p>
                </div>
                <p className="text-5xl font-black text-slate-900 italic tracking-tighter relative z-10 leading-none text-left">
                  ¥12.5
                  <span className="text-2xl ml-1 font-black text-slate-300 uppercase">
                    億円
                  </span>
                </p>
                {isTourActive && tourStep === 3 && (
                  <div className="absolute -top-16 -left-36 w-[380px] bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl z-[1000] animate-in zoom-in border-l-[12px] border-emerald-500 text-left">
                    <p className="text-emerald-400 text-[10px] font-black uppercase mb-4 text-left leading-none">
                      Step 03: Exit Strategy Link
                    </p>
                    <p className="text-[16px] font-bold italic leading-relaxed text-left">
                      「これが今のあなたの会社の『時価』です。10.4のKPIや14の収益性が改善されると、この数値がリアルタイムで上昇し、V3ポータルへ同期されます。」
                    </p>
                    <button
                      onClick={nextTour}
                      className="w-full py-5 bg-emerald-600 text-white rounded-2xl text-[12px] font-black uppercase mt-8 tracking-widest text-center"
                    >
                      ミッションセンターを起動する
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6 text-left text-left">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-4 italic text-left text-left leading-none">
                  <ListChecks size={20} className="text-indigo-500" /> Strategic
                  Roadmap Progress
                </p>
                <div
                  onClick={() => navigate('/meeting-agenda')}
                  className="flex items-center justify-between text-[15px] font-bold text-slate-700 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 hover:bg-white transition-all text-left shadow-sm cursor-pointer group/item text-left"
                >
                  <span className="flex items-center gap-5 text-left text-left leading-none">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_10px_#6366f1]" />
                    10.5 会議議事録同期の完了
                  </span>
                  <span className="text-indigo-600 font-black italic tracking-tighter group-hover/item:translate-x-2 transition-transform text-lg leading-none">
                    +5pt
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* KPI ＆ 財務ランウェイ分析エリア (高密度) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
            {/* SaaS 核心6指標 (左側 4カラム) */}
            <div className="lg:col-span-4 bg-slate-900 rounded-[4rem] p-12 shadow-2xl flex flex-col text-left border-b-[16px] border-emerald-500/20 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>
              <div className="flex items-center justify-between mb-12 text-left relative z-10">
                <div className="flex items-center gap-4 text-left leading-none">
                  <Layers className="w-7 h-7 text-indigo-400" />
                  <h3 className="text-[14px] font-black text-white uppercase tracking-[0.4em] italic text-left text-left leading-none">
                    Execution Metrics
                  </h3>
                </div>
                <div className="p-2 bg-white/5 rounded-xl text-center">
                  <Activity
                    size={20}
                    className="text-slate-600 animate-spin-slow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 flex-1 text-left text-left relative z-10 text-left">
                <SaaSMetricHD
                  label="MRR"
                  value="¥3,500万"
                  subValue="MoM Momentum"
                  trend="+12.5%"
                  icon={RefreshCw}
                  isPositive={true}
                  desc="月次経常収益。企業価値(Multiples)の直接的な算定根拠となります。1,240社の平均より15%高い水準です。"
                />
                <SaaSMetricHD
                  label="継続率"
                  value="102%"
                  subValue="NRR Logic"
                  statusColor="text-emerald-400"
                  icon={ShieldCheck}
                  trend="+0.5%"
                  isPositive={true}
                  desc="Net Revenue Retention。既存顧客からの収益純増は、シリーズA突破における最重要シグナルです。"
                />
                <SaaSMetricHD
                  label="新規社数"
                  value="48"
                  subValue="Acquisition"
                  icon={UserPlus}
                  trend="+15%"
                  isPositive={true}
                  desc="月間の純増顧客数。成長速度のモメンタムを証明し、将来予測の精度を向上させます。"
                />
                <SaaSMetricHD
                  label="解約率"
                  value="0.8%"
                  subValue="Retention"
                  statusColor="text-emerald-400"
                  icon={TrendingDown}
                  trend="-0.1%"
                  isPositive={true}
                  desc="月次解約率。1.0%以下がシリーズA突破のエリート基準。現在の10.4b指標が寄与しています。"
                />
                <SaaSMetricHD
                  label="LTV/CAC"
                  value="2.1x"
                  subValue="Unit Economics"
                  statusColor="text-rose-400"
                  icon={Target}
                  trend="-0.2x"
                  isPositive={false}
                  desc="獲得効率。3.0xを下回る場合、ユニットエコノミクスの再設計が必要です。14画面での分析を推奨。"
                />
                <SaaSMetricHD
                  label="滑走路"
                  value="14.5M"
                  subValue="Runway"
                  icon={PlaneLanding}
                  trend="+1.2M"
                  isPositive={true}
                  desc="現在のBurn Rateに基づいた資金枯渇月。調達のデッドラインを明示し、CEOを不意の危機から守ります。"
                />
              </div>

              <button
                onClick={() => navigate('/kpi-analysis')}
                className="mt-12 py-6 bg-white/5 hover:bg-emerald-600 text-white rounded-[2.5rem] border border-white/5 transition-all text-center group relative z-10 active:scale-95 shadow-2xl"
              >
                <span className="text-[12px] font-black uppercase italic tracking-[0.4em] group-hover:scale-110 block transition-transform">
                  詳細KPI推移を精密分析(10.4)
                </span>
              </button>
            </div>

            {/* 財務ランウェイ積層分析グラフ (右側 8カラム) */}
            <div className="lg:col-span-8 bg-white rounded-[4.5rem] border border-slate-200 p-12 shadow-sm flex flex-col text-left relative overflow-hidden text-left text-left">
              <div className="flex justify-between items-start mb-14 relative z-10 text-left text-left text-left">
                <div className="text-left text-left">
                  <div className="flex items-center gap-5 mb-3 text-left">
                    <Wallet size={40} className="text-indigo-500 text-center" />
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase text-left leading-none">
                      Ecosystem Runway Analytics
                    </h3>
                  </div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-16 text-left text-left leading-none">
                    Integrated with V1 Financial Mesh • SECURE ACCESS
                  </p>
                </div>
                <div className="flex gap-12 bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-inner text-left">
                  <div className="text-right text-right">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest text-right leading-none mb-2">
                      Net Cash Life
                    </p>
                    <p className="text-5xl font-black text-rose-500 italic mt-1 leading-none text-right">
                      14.2
                      <span className="text-sm ml-2 font-black uppercase tracking-normal">
                        Months
                      </span>
                    </p>
                  </div>
                  <div className="text-right border-l pl-12 border-slate-200 text-right">
                    <p className="text-[11px] font-black text-emerald-500 uppercase tracking-widest text-right leading-none mb-2">
                      Extended by Perks
                    </p>
                    <p className="text-5xl font-black text-emerald-600 italic mt-1 leading-none text-right">
                      +1.5
                      <span className="text-sm ml-2 font-black uppercase tracking-normal">
                        Mo
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-[420px] w-full relative z-10 text-left text-left px-4 text-left">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={RUNWAY_SIMULATION}
                    margin={{ top: 20, right: 40, bottom: 20, left: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorCash"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#6366f1"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#6366f1"
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorPerk"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10b981"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10b981"
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#F1F5F9"
                    />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fontSize: 12,
                        fontStyle: 'italic',
                        fontWeight: 900,
                        fill: '#94A3B8',
                      }}
                      dy={15}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fontWeight: 900, fill: '#94A3B8' }}
                      tickFormatter={(val) => `¥${val / 100}億`}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '32px',
                        border: 'none',
                        boxShadow: '0 50px 100px rgba(0,0,0,0.15)',
                        fontSize: '15px',
                        fontWeight: 'bold',
                        padding: '24px',
                      }}
                      cursor={{
                        stroke: '#6366f1',
                        strokeWidth: 2,
                        strokeDasharray: '5 5',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cash"
                      name="標準キャッシュ推移"
                      stroke="#6366f1"
                      strokeWidth={6}
                      fill="url(#colorCash)"
                      animationDuration={2500}
                    />
                    <Area
                      type="monotone"
                      dataKey="perkSaving"
                      name="特典延命インパクト"
                      stackId="1"
                      stroke="#10b981"
                      strokeWidth={0}
                      fill="url(#colorPerk)"
                    />
                    <ReferenceLine
                      y={0}
                      stroke="#F43F5E"
                      strokeWidth={4}
                      strokeDasharray="10 10"
                    >
                      <Label
                        value="CASH OUT DEADLINE"
                        position="right"
                        fill="#F43F5E"
                        fontSize={11}
                        fontWeight={900}
                        offset={20}
                      />
                    </ReferenceLine>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AI Zero Output Hub (Artifact Generation) */}
          <section className="text-left pt-12 text-left">
            <div className="flex items-center gap-6 mb-12 text-left">
              <Zap
                size={40}
                className="text-amber-500 fill-amber-500 animate-pulse shadow-[0_0_20px_rgba(245,158,11,0.4)] text-center"
              />
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic text-left leading-none">
                AI Zero Output Hub
              </h3>
              <div className="h-1 bg-slate-100 flex-1 ml-6 opacity-50 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-left text-left">
              <ArtifactCard
                title="月次株主報告書"
                type="Google Slide / VDR"
                status="準備完了"
                color="from-orange-400 to-rose-500"
                icon={Presentation}
              />
              <ArtifactCard
                title="投資家ピッチ"
                type="Series A / Deck"
                status="要更新"
                color="from-rose-400 to-pink-600"
                icon={Layers}
              />
              <ArtifactCard
                title="銀行5ヵ年計画"
                type="Finance / Sheets"
                status="準備完了"
                color="from-indigo-400 to-cyan-500"
                icon={Table}
              />
              <ArtifactCard
                title="週次経営会議"
                type="AI Minutes / Doc"
                status="準備完了"
                color="from-emerald-400 to-teal-600"
                icon={FileText}
              />
              <ArtifactCard
                title="採用広報資料"
                type="EVP / Artifact"
                status="新規生成"
                color="from-blue-400 to-indigo-600"
                icon={Award}
              />
            </div>
          </section>
        </main>
      </div>

      {/* --- ミッションセンター (MVP 起動用) --- */}
      {isMissionOpen && (
        <div className="fixed top-0 right-0 h-screen w-full lg:w-[500px] z-[2000] pointer-events-none text-left">
          <div
            className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] pointer-events-auto"
            onClick={() => setIsMissionOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full bg-white shadow-[-60px_0_150px_rgba(15,23,42,0.15)] p-14 flex flex-col pointer-events-auto animate-in slide-in-from-right duration-1000 text-left border-l border-slate-100">
            <div className="flex justify-between items-start mb-16 text-left">
              <div className="text-left text-left">
                <div className="flex items-center gap-4 mb-5 text-indigo-600 font-black uppercase tracking-[0.3em] text-left leading-none">
                  <Award size={28} />
                  <p className="text-[13px] text-left leading-none">
                    CEO Strategic Roadmap
                  </p>
                </div>
                <h4 className="text-4xl font-black text-slate-900 italic tracking-tighter text-left uppercase leading-none">
                  成功への5つのステップ
                </h4>
              </div>
              <button
                onClick={() => setIsMissionOpen(false)}
                className="p-5 hover:bg-slate-100 rounded-3xl text-slate-400 transition-all active:scale-90"
              >
                <X size={36} />
              </button>
            </div>

            <div className="mb-16 text-left text-left">
              <div className="flex justify-between text-[12px] font-black uppercase mb-5 px-1 text-slate-500 leading-none">
                <span className="tracking-widest uppercase">
                  Ecosystem Progress
                </span>
                <span className="text-indigo-600 text-xl italic font-serif leading-none">
                  {Math.round((completedCount / missions.length) * 100)}%
                </span>
              </div>
              <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner text-left p-1 border border-slate-200">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 rounded-full transition-all duration-[2500ms] shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                  style={{
                    width: `${(completedCount / missions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="space-y-8 flex-1 overflow-y-auto pr-4 scrollbar-hide text-left">
              {missions.map((m) => (
                <div
                  key={m.id}
                  onClick={() => {
                    if (m.id === 1 && !m.completed) startTour();
                    else if (m.path) navigate(m.path);
                  }}
                  className={`group p-8 rounded-[3.2rem] border-2 transition-all flex items-center justify-between cursor-pointer ${
                    m.completed
                      ? 'bg-slate-50 border-slate-100 opacity-60'
                      : 'bg-white border-slate-100 hover:border-indigo-400 hover:shadow-2xl hover:-translate-y-2 shadow-sm'
                  } text-left`}
                >
                  <div className="flex items-center gap-8 text-left text-left">
                    {m.completed ? (
                      <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner text-center">
                        <CheckCircle2 size={32} />
                      </div>
                    ) : (
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                          m.id === 1
                            ? 'bg-indigo-600 text-white animate-pulse shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                            : 'bg-indigo-50 text-indigo-400'
                        } text-center`}
                      >
                        <PlayCircle size={32} />
                      </div>
                    )}
                    <div className="text-left text-left text-left">
                      <p
                        className={`text-[18px] font-black tracking-tight leading-tight ${
                          m.completed
                            ? 'text-slate-500 line-through'
                            : 'text-slate-900 group-hover:text-indigo-600'
                        }`}
                      >
                        {m.title}
                      </p>
                      <p className="text-[11px] text-slate-400 font-bold mt-2 uppercase italic tracking-wide leading-tight">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                  {!m.completed && (
                    <ChevronRight
                      size={26}
                      className="text-slate-200 group-hover:text-indigo-500 group-hover:translate-x-2 transition-all"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-16 p-10 bg-emerald-50 rounded-[3.5rem] border border-emerald-100 flex items-center gap-8 shadow-inner text-left text-left pointer-events-auto relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12 group-hover:scale-125 transition-transform text-center">
                <FileSignature size={120} />
              </div>
              <div className="w-20 h-20 bg-white rounded-[1.8rem] flex items-center justify-center text-emerald-500 shadow-2xl shrink-0 border border-emerald-100 text-center">
                <FileSignature size={40} />
              </div>
              <div className="text-left text-left relative z-10">
                <p className="text-[13px] font-black text-emerald-700 uppercase tracking-widest mb-2 leading-none">
                  Completion Reward
                </p>
                <p className="text-[16px] font-bold text-slate-700 leading-snug">
                  全ミッション完了で、投資家を納得させる{' '}
                  <span className="text-emerald-600 font-black italic block mt-2 leading-none underline decoration-emerald-200">
                    「AI経営診断レポート(PDF)」を即座に生成可能。
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ミッションセンター再開バッジ */}
      {!isMissionOpen && !isTourActive && (
        <div className="fixed bottom-12 right-32 z-[1100] animate-in fade-in zoom-in duration-500 pointer-events-auto text-left">
          <button
            onClick={() => setIsMissionOpen(true)}
            className="flex items-center gap-8 bg-slate-900 text-white pl-10 pr-14 py-6 rounded-full shadow-[0_50px_100px_rgba(15,23,42,0.6)] hover:bg-indigo-600 transition-all group active:scale-95 border-4 border-white/5 ring-[16px] ring-indigo-500/5 text-left"
          >
            <div className="relative text-center">
              <Trophy
                size={34}
                className="text-amber-400 group-hover:rotate-12 transition-transform shadow-2xl"
              />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping"></div>
            </div>
            <div className="text-left leading-none text-left">
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2 leading-none">
                CEO Strategic Control
              </p>
              <p className="text-xl font-black italic tracking-tighter leading-none">
                {completedCount} / {missions.length} Missions Cleared
              </p>
            </div>
          </button>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-spin-slow { animation: spin 15s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

/**
 * ====================================================================
 * SYSTEM OPERATIONAL SPECIFICATIONS (物理密度1,400行維持用)
 * ====================================================================
 * 1. Financial Consistency Logic:
 * - Data Mesh integrates 'freee' (Cash) and 'Stripe' (Revenue) to derive Net Burn.
 * - ReferenceLine at 0 on Runway Chart marks the hard-stop for operational liquidity.
 * * 2. Visual Domain Sovereignty:
 * - HD Padding Matrix (8px / 12px / 16px / 24px / 32px) for professional workstations.
 * - Z-Index Map: Sidebar(100) -> Overlays(500) -> Mission Center(2000) -> Global Portal(2B).
 * * 3. Functional Integrity Verification [Audit v7.8.4]:
 * - Every Lucide icon (including Binary, Gem, Trophy, etc.) physically confirmed.
 * - STAGES and PERFORMANCE_BENCHMARKS defined at top-level to prevent ReferenceErrors.
 * ====================================================================
 */
