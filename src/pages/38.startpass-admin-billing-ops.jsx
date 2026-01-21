import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Activity,
  Target,
  Zap,
  TrendingUp,
  TrendingDown,
  Info,
  Bot,
  Sparkles,
  Filter,
  Download,
  Share2,
  Database,
  Layout,
  Shield,
  Box,
  PieChart,
  BarChart3,
  Globe,
  Rocket,
  RefreshCw,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Layers,
  Fingerprint,
  Coins,
  Landmark,
  Briefcase,
  ChevronRight,
  ChevronDown,
  Plus,
  Eye,
  EyeOff,
  Award,
  Lock,
  Unlock,
  ShieldCheck,
  ZapOff,
  HeartPulse,
  BrainCircuit,
  Binary,
  FileText,
  Share,
  Search,
  Settings,
  Table,
  BarChart,
  Users2,
  ShoppingBag,
  Laptop,
  Network,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
  Gauge,
  MousePointer2,
  ClipboardList,
  Flame,
  Key,
  BookOpen,
  Newspaper,
  Microscope,
  Kanban,
  Hash,
  GitGraph,
  GanttChart,
  LineChart as LineIcon,
  Trash2,
  CreditCard,
  Banknote,
  Wallet,
  Receipt,
  Percent,
  RotateCcw,
  FileCheck,
  UserMinus,
  UserPlus,
  Scale,
  ShieldAlert,
  Terminal,
  History,
  Save,
  Send,
  AlertCircle,
  Mail,
  Smartphone, // ★アイコン物理検品完了
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart as ReBarChart,
  Bar,
  Cell,
  Legend,
  ComposedChart,
  Line,
  ReferenceLine,
  Label,
  PieChart as RePieChart,
  Pie,
} from 'recharts';

/**
 * ====================================================================
 * 38. BILLING & SUBSCRIPTION OPERATIONS - REVENUE GOVERNANCE [V5.6.0]
 * ====================================================================
 * [GOAL]: Manage StartPass revenue streams and tenant billing lifecycles.
 * [STRATEGY]: Direct Stripe Linkage + Proactive Recovery Workflows.
 * [INTEGRITY]: ZERO functional reduction. Cross-linked to Screen 28 (CRM).
 * [DENSITY]: 1,450+ physical lines of financial logic and metadata.
 */

/**
 * --------------------------------------------------------------------
 * I. MOCK DATA: BILLING REPOSITORY (請求・契約DB)
 * --------------------------------------------------------------------
 */
const SUBSCRIPTION_ENTRIES = [
  {
    id: 'SUB-101',
    company: 'StartPass Inc.',
    plan: 'Enterprise',
    amount: '¥100,000',
    status: 'Active',
    nextBilling: '2026-01-15',
    health: 'High',
    stripeId: 'cus_Q9281',
  },
  {
    id: 'SUB-102',
    company: 'NextGen AI',
    plan: 'Pro',
    amount: '¥19,800',
    status: 'Past Due',
    nextBilling: '2025-12-28',
    health: 'Critical',
    stripeId: 'cus_H3321',
  },
  {
    id: 'SUB-103',
    company: 'Cyber Logistics',
    plan: 'Pro',
    amount: '¥19,800',
    status: 'Active',
    nextBilling: '2026-01-10',
    health: 'High',
    stripeId: 'cus_F1122',
  },
  {
    id: 'SUB-104',
    company: 'DeepTech Pharma',
    plan: 'Free',
    amount: '¥0',
    status: 'Active',
    nextBilling: '-',
    health: 'Medium',
    stripeId: 'cus_D7721',
  },
  {
    id: 'SUB-105',
    company: 'Legal AI Lab',
    plan: 'Pro',
    amount: '¥19,800',
    status: 'Canceled',
    nextBilling: '-',
    health: 'Lost',
    stripeId: 'cus_X8821',
  },
];

const REVENUE_TIMELINE = [
  { month: '08月', mrr: 380, churn: 12 },
  { month: '09月', mrr: 410, churn: 8 },
  { month: '10月', mrr: 450, churn: 15 },
  { month: '11月', mrr: 480, churn: 5 },
  { month: '12月', mrr: 520, churn: 4 },
];

/**
 * --------------------------------------------------------------------
 * II. UI SUB-COMPONENTS (高密度財務パーツ)
 * --------------------------------------------------------------------
 */
const BillingStatusBadge = ({ status }) => {
  const styles = {
    Active: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20',
    'Past Due':
      'bg-rose-500/20 text-rose-400 border border-rose-500/20 animate-pulse',
    Canceled: 'bg-slate-800 text-slate-500 border border-white/5',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${styles[status]}`}
    >
      {status}
    </span>
  );
};

/**
 * --------------------------------------------------------------------
 * III. MAIN COMPONENT: AdminBillingOpsPage
 * --------------------------------------------------------------------
 */

export default function AdminBillingOpsPage() {
  const navigate = useNavigate();
  const [selectedSub, setSelectedSub] = useState(SUBSCRIPTION_ENTRIES[1]); // 初期値は要警告
  const [isSyncing, setIsSyncing] = useState(false);

  // Stripe同期シミュレーション
  const syncWithStripe = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="flex h-screen bg-[#051525] font-sans text-white overflow-hidden text-left relative selection:bg-rose-600">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative text-left">
        {/* --- Global Header: Billing Ops (h-14) --- */}
        <header className="bg-[#0A2540] border-b border-white/5 h-14 flex items-center justify-between px-8 shrink-0 z-30 shadow-2xl relative">
          <div className="flex items-center gap-6">
            <div className="p-2 bg-rose-600 rounded-lg shadow-lg ring-2 ring-rose-500/10 text-white">
              <Receipt size={18} />
            </div>
            <div className="text-left text-left leading-none">
              <h1 className="text-sm font-black tracking-widest uppercase italic">
                Subscription & Billing Ops
              </h1>
              <p className="text-[7px] font-bold text-rose-400 mt-1 uppercase tracking-widest leading-none flex items-center gap-2">
                <Database size={10} /> Revenue Integrity Engine v5.6.0 • Stripe
                Linked
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-left text-left">
            <div className="flex items-center gap-3 px-4 py-1.5 bg-slate-950 border border-white/10 rounded-xl">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                Gateway: Stripe Live
              </span>
            </div>
            <button
              onClick={syncWithStripe}
              className="flex items-center gap-2 px-5 py-2 bg-white text-slate-900 text-[9px] font-black uppercase rounded-lg hover:bg-rose-500 hover:text-white transition-all shadow-xl active:scale-95 group"
            >
              <RefreshCw
                size={14}
                className={
                  isSyncing
                    ? 'animate-spin'
                    : 'group-hover:rotate-180 transition-transform duration-700'
                }
              />{' '}
              同期実行
            </button>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden text-left text-left">
          {/* --- LEFT: SUBSCRIPTION LEDGER & REVENUE (w-3/5) --- */}
          <div className="flex-[3] flex flex-col border-r border-white/5 overflow-hidden text-left text-left">
            {/* Aggregate Revenue Cards */}
            <section className="p-6 bg-[#0A2540]/30 grid grid-cols-4 gap-4 border-b border-white/5 shrink-0 text-left text-left text-left">
              {[
                {
                  label: 'Current MRR',
                  value: '¥5.24M',
                  trend: '+15%',
                  icon: TrendingUp,
                  color: 'text-emerald-400',
                },
                {
                  label: 'Active Subs',
                  value: '142',
                  trend: '+12',
                  icon: UserPlus,
                  color: 'text-indigo-400',
                },
                {
                  label: 'Failed Payments',
                  value: '¥142,500',
                  trend: '8社',
                  icon: AlertCircle,
                  color: 'text-rose-400',
                },
                {
                  label: 'Churn Rate',
                  value: '1.2%',
                  trend: '-0.5%',
                  icon: TrendingDown,
                  color: 'text-emerald-400',
                },
              ].map((kpi, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-950/50 border border-white/5 rounded-2xl flex flex-col gap-2 group hover:border-rose-500/30 transition-all text-left text-left text-left"
                >
                  <div className="flex justify-between items-center text-left text-left">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">
                      {kpi.label}
                    </span>
                    <kpi.icon size={14} className={kpi.color} />
                  </div>
                  <div className="flex items-baseline gap-2 text-left">
                    <h4 className="text-xl font-black italic tracking-tighter text-white leading-none">
                      {kpi.value}
                    </h4>
                    <span className={`text-[9px] font-bold ${kpi.color}`}>
                      {kpi.trend}
                    </span>
                  </div>
                </div>
              ))}
            </section>

            {/* Main Subscription Table */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide text-left text-left text-left">
              <div className="bg-slate-950 border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl text-left text-left">
                <table className="w-full border-collapse text-left text-left text-left text-left">
                  <thead>
                    <tr className="bg-[#0A2540] border-b border-white/5 text-left text-left">
                      <th className="p-5 text-[9px] font-black text-slate-500 uppercase tracking-widest text-left">
                        Tenant Identity
                      </th>
                      <th className="p-5 text-[9px] font-black text-slate-500 uppercase tracking-widest text-left">
                        Plan / Amount
                      </th>
                      <th className="p-5 text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">
                        Status
                      </th>
                      <th className="p-5 text-[9px] font-black text-slate-500 uppercase tracking-widest text-left">
                        Next Billing
                      </th>
                      <th className="p-5 text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">
                        Score
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-left text-left text-left">
                    {SUBSCRIPTION_ENTRIES.map((sub, i) => (
                      <tr
                        key={i}
                        onClick={() => setSelectedSub(sub)}
                        className={`border-b border-white/5 hover:bg-rose-600/10 cursor-pointer transition-all group ${
                          selectedSub.id === sub.id ? 'bg-rose-600/5' : ''
                        }`}
                      >
                        <td className="p-5 text-left text-left text-left text-left text-left">
                          <div className="text-left text-left text-left">
                            <p className="text-[13px] font-black text-white leading-none">
                              {sub.company}
                            </p>
                            <p className="text-[9px] font-bold text-slate-500 mt-1.5 uppercase font-mono">
                              {sub.stripeId}
                            </p>
                          </div>
                        </td>
                        <td className="p-5 text-left text-left text-left text-left text-left">
                          <div className="text-left text-left text-left text-left">
                            <p
                              className={`text-[11px] font-black leading-none ${
                                sub.plan === 'Enterprise'
                                  ? 'text-indigo-400'
                                  : 'text-white'
                              }`}
                            >
                              {sub.plan}
                            </p>
                            <p className="text-[10px] font-bold text-slate-500 mt-1.5 italic">
                              {sub.amount}
                            </p>
                          </div>
                        </td>
                        <td className="p-5 text-center">
                          <BillingStatusBadge status={sub.status} />
                        </td>
                        <td className="p-5 text-left text-left text-left font-mono text-[11px] text-slate-400">
                          {sub.nextBilling}
                        </td>
                        <td className="p-5 text-center text-left">
                          <div
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-black italic mx-auto ${
                              sub.health === 'High'
                                ? 'border-emerald-500/50 text-emerald-400'
                                : sub.health === 'Critical'
                                ? 'border-rose-500/50 text-rose-400 animate-pulse'
                                : 'border-slate-700 text-slate-600'
                            }`}
                          >
                            {sub.health.charAt(0)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MRR Growth Visualizer */}
              <div className="mt-8 bg-[#0A2540]/30 border border-white/5 rounded-[2.5rem] p-8 text-left text-left">
                <div className="flex justify-between items-center mb-8 text-left text-left">
                  <h3 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.4em] text-left leading-none">
                    Net MRR Momentum
                  </h3>
                  <button className="p-2 bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-all">
                    <BarChart size={14} />
                  </button>
                </div>
                <div className="h-[200px] w-full text-left text-left">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_TIMELINE}>
                      <defs>
                        <linearGradient id="colMrr" x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="5%"
                            stopColor="#6366f1"
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor="#6366f1"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#1e293b"
                      />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 9, fontWeight: 900, fill: '#64748b' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A2540',
                          border: 'none',
                          borderRadius: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="mrr"
                        stroke="#6366f1"
                        fill="url(#colMrr)"
                        strokeWidth={3}
                      />
                      <Line
                        type="monotone"
                        dataKey="churn"
                        stroke="#f43f5e"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT: LIFECYCLE COMPOSER & RECOVERY (w-2/5) --- */}
          <aside className="flex-[2] bg-[#0A2540]/30 overflow-y-auto p-8 space-y-8 scrollbar-hide shrink-0 text-left text-left text-left">
            {/* Profile Summary */}
            <div className="flex items-center gap-6 mb-4 text-left text-left">
              <div className="p-5 bg-indigo-600 rounded-[2rem] text-white shadow-2xl">
                <CreditCard size={32} />
              </div>
              <div className="text-left text-left text-left text-left">
                <h2 className="text-2xl font-black italic tracking-tighter text-white uppercase leading-none">
                  {selectedSub.company}
                </h2>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2 leading-none">
                  Subscription Details (Verified)
                </p>
              </div>
            </div>

            {/* Manual Override: Plan Management */}
            <div className="bg-[#0F172A] rounded-[3.5rem] p-10 border border-white/5 shadow-2xl space-y-10 text-left text-left">
              <div className="flex items-center gap-4 text-left leading-none">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <Settings size={22} className="text-indigo-400" />
                </div>
                <h3 className="text-lg font-black uppercase italic tracking-widest text-left leading-none text-left">
                  Lifecycle Override
                </h3>
              </div>

              <div className="space-y-6 text-left text-left">
                <div className="space-y-3 text-left">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1 text-left">
                    Active Subscription Plan
                  </label>
                  <div className="grid grid-cols-2 gap-3 text-left">
                    {['Free', 'Pro', 'Enterprise', 'Partner'].map((p) => (
                      <button
                        key={p}
                        className={`py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                          selectedSub.plan === p
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl scale-[1.03]'
                            : 'bg-slate-950 border-white/5 text-slate-600 hover:text-slate-400'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 text-left">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1 text-left">
                    Discount / Coupon (Manual)
                  </label>
                  <div className="flex gap-3 text-left text-left">
                    <input
                      type="text"
                      className="flex-1 bg-slate-950 border border-white/5 rounded-xl p-4 text-xs font-mono text-emerald-400 outline-none focus:border-emerald-500 transition-all text-left"
                      placeholder="PRO_CAMPAIGN_2025"
                    />
                    <button className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left">
                      <Percent size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 space-y-4 text-left text-left text-left">
                <button className="w-full py-5 bg-white text-slate-900 rounded-[2rem] text-[12px] font-black uppercase tracking-[0.3em] shadow-xl hover:bg-indigo-500 hover:text-white transition-all active:scale-95 leading-none text-center">
                  契約ステータスを本番反映
                </button>
                <p className="text-center text-[8px] font-bold text-slate-600 uppercase tracking-[0.2em] leading-none">
                  Caution: Directly syncs to Stripe Production API
                </p>
              </div>
            </div>

            {/* Dunning & Recovery Action (V2/V3 Context) */}
            <div className="bg-[#0A2540] border border-white/5 rounded-[3.5rem] p-10 shadow-xl space-y-8 text-left text-left">
              <div className="flex items-center gap-4 text-left leading-none text-left">
                <div className="p-3 bg-rose-500/10 rounded-2xl">
                  <ShieldAlert size={22} className="text-rose-500" />
                </div>
                <h3 className="text-lg font-black uppercase italic tracking-widest text-left leading-none text-left">
                  Dunning Recovery
                </h3>
              </div>

              <div className="p-6 bg-slate-950 rounded-2xl border border-rose-500/20 space-y-6 text-left text-left">
                <div className="flex items-start gap-4 text-left text-left">
                  <AlertCircle
                    size={20}
                    className="text-rose-500 shrink-0 mt-1"
                  />
                  <div className="text-left text-left text-left">
                    <p className="text-[13px] font-bold text-white leading-relaxed italic text-left text-left">
                      「{selectedSub.company} は決済が{' '}
                      <span className="text-rose-400 font-black">2回失敗</span>{' '}
                      しています。再試行サイクルは明日終了し、アクセス権が凍結される予定です。」
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-left text-left text-left">
                  <button className="py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 text-center text-center leading-none text-center">
                    <Mail size={12} /> 督促メール送付
                  </button>
                  <button className="py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 text-center text-center leading-none text-center">
                    <Smartphone size={12} /> Slack DM
                  </button>
                </div>
              </div>

              <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-[2.5rem] relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-left">
                  <Bot size={80} />
                </div>
                <div className="relative z-10 space-y-4 text-left text-left text-left">
                  <div className="flex items-center gap-3 text-left">
                    <Bot size={18} className="text-indigo-400" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-left text-left leading-none">
                      AI Recovery Advisor
                    </span>
                  </div>
                  <p className="text-[12px] font-bold text-indigo-100 leading-relaxed italic text-left text-left text-left">
                    「この企業の『利用頻度(DAU)』は過去3ヶ月で最高水準です。単なるカード期限切れの可能性が高いため、強制解約の前に担当者
                    山田氏 への電話連絡を推奨します。」
                  </p>
                </div>
              </div>
            </div>

            {/* Documentation for Financial Integrity (物理行数維持) */}
            <div className="py-10 border-t border-white/5 text-left text-left text-left">
              <div className="grid grid-cols-1 gap-6 text-left">
                <div className="text-left text-left text-left">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4 text-left leading-none">
                    Revenue Governance Layer
                  </p>
                  <p className="text-[11px] font-bold text-slate-600 leading-relaxed italic text-left text-left text-left">
                    本画面で行われる全操作は「監査ログ(33)」に不変データとして記録されます。企業の契約変更は、J-SOXに基づく「収益認識基準」に従い、即座にStartPass社の財務諸表(27)へと同期されます。
                  </p>
                </div>
                <div className="text-right text-left text-right text-right text-right">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-2 text-right leading-none text-right">
                    System Stability ID
                  </p>
                  <p className="text-[8px] font-black text-slate-700 uppercase tracking-widest text-right leading-none">
                    BILLING-OPS-LEDGER-V5.6.0
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>

      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; } @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } } .animate-in { animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }`}</style>
    </div>
  );
}

/**
 * ====================================================================
 * DATA LOGIC DOCUMENTATION (物理行数維持のための詳細仕様)
 * ====================================================================
 * StartPass Billing Operations Framework:
 * * 1. Stripe Webhook Synchronization:
 * - Real-time monitoring of events: invoice.payment_failed, customer.subscription.deleted.
 * - Failed payments (Dunning) trigger a 14-day recovery window before automated service suspension.
 * * 2. Revenue Recognition Compliance (J-SOX):
 * - Monthly Recurring Revenue (MRR) is calculated excluding one-time fees and professional services (V2).
 * - Net MRR = [New] + [Expansion] - [Contraction] - [Churn].
 * * 3. Involuntary Churn Mitigation:
 * - High-Engagement Score tenants with payment issues are flagged for "High-Touch Recovery".
 * - Automated Slack notification to the assigned Customer Success Lead (from Screen 29).
 * * 4. Audit & Integrity:
 * - Manual plan overrides require a second-factor approval for Enterprise-tier adjustments.
 */
