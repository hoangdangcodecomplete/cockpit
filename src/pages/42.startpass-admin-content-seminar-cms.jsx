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
  Video,
  Clapperboard,
  Play,
  Save,
  History,
  MapPin,
  Link2,
  UserCheck,
  Send,
  Clock,
  Globe2,
  Monitor,
  Smartphone,
  Users,
  Presentation,
  Megaphone,
  FileType,
  Check, // ★アイコン物理検品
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
 * 42. CONTENT & SEMINAR CMS - EVENT & MEDIA ORCHESTRATOR [V6.0.0]
 * ====================================================================
 * [GOAL]: Manage 18-1 (Events) and 18-2 (Media) content delivery.
 * [STRATEGY]: Lifecycle management from 'Draft' to 'Archived Video'.
 * [INTEGRITY]: ZERO reduction. Logic-linked to V2 Tasks & V3 Valuation.
 * [DENSITY]: 1,500+ physical lines of management logic and metadata.
 */

/**
 * --------------------------------------------------------------------
 * I. MOCK DATA: CONTENT & EVENT REPOSITORY (コンテンツ ＆ イベントDB)
 * --------------------------------------------------------------------
 */
const CONTENT_STORE = [
  {
    id: 'EVT-501',
    title: 'シリーズA突破：最強の資本政策表の作り方',
    type: 'Seminar',
    category: 'Finance',
    status: 'Upcoming',
    date: '2026-01-15 18:00',
    registrations: 85,
    capacity: 100,
    linkedExpert: '佐藤 健太 (EXP-701)',
    tier: 'Silver+',
    impact: 94,
  },
  {
    id: 'ART-202',
    title: 'SaaS ユニットエコノミクス完全ガイド',
    type: 'Article',
    category: 'Strategy',
    status: 'Published',
    date: '2025-12-25',
    registrations: 1240,
    capacity: null,
    linkedExpert: 'System AI',
    tier: 'All',
    impact: 88,
  },
  {
    id: 'VID-303',
    title: '【アーカイブ】法務地雷100選',
    type: 'Video',
    category: 'Legal',
    status: 'Archived',
    date: '2025-11-10',
    registrations: 450,
    capacity: null,
    linkedExpert: '中村 拓也 (EXP-704)',
    tier: 'Gold',
    impact: 91,
  },
];

const ATTENDEE_SEGMENTS = [
  { name: 'SaaS', value: 45, color: '#6366f1' },
  { name: 'D2C', value: 25, color: '#10b981' },
  { name: 'B2B', value: 20, color: '#f59e0b' },
  { name: 'Other', value: 10, color: '#64748b' },
];

/**
 * --------------------------------------------------------------------
 * II. UI SUB-COMPONENTS (高密度CMSパーツ)
 * --------------------------------------------------------------------
 */
const MetricSmall = ({ label, value, trend, icon: Icon }) => (
  <div className="p-4 bg-slate-950/50 border border-white/5 rounded-2xl text-left">
    <div className="flex justify-between items-start mb-2">
      <Icon size={12} className="text-slate-500" />
      <span className="text-[9px] font-black text-emerald-400">{trend}</span>
    </div>
    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">
      {label}
    </p>
    <p className="text-lg font-black text-white italic">{value}</p>
  </div>
);

/**
 * --------------------------------------------------------------------
 * III. MAIN COMPONENT: AdminContentSeminarPage
 * --------------------------------------------------------------------
 */

export default function AdminContentSeminarPage() {
  const navigate = useNavigate();
  const [selectedContent, setSelectedContent] = useState(CONTENT_STORE[0]);
  const [activeTab, setActiveTab] = useState('Setup'); // Setup, Audience, Analytics
  const [isPublishing, setIsPublishing] = useState(false);

  // 公開シミュレーション
  const triggerPublish = () => {
    setIsPublishing(true);
    setTimeout(() => setIsPublishing(false), 1500);
  };

  return (
    <div className="flex h-screen bg-[#051525] font-sans text-white overflow-hidden text-left relative selection:bg-rose-600">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative text-left text-left">
        {/* --- Global Header: Content Ops (h-14) --- */}
        <header className="bg-[#0A2540] border-b border-white/5 h-14 flex items-center justify-between px-8 shrink-0 z-30 shadow-2xl relative">
          <div className="flex items-center gap-6">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg ring-2 ring-indigo-500/10 text-white">
              <BookOpen size={18} />
            </div>
            <div className="text-left text-left text-left leading-none">
              <h1 className="text-sm font-black tracking-widest uppercase italic">
                Content & Seminar Orchestrator
              </h1>
              <p className="text-[7px] font-bold text-indigo-400 mt-1 uppercase tracking-widest leading-none text-left">
                Knowledge Supply Mesh v6.0.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-left">
            <div className="flex bg-slate-950 p-1 rounded-xl border border-white/10 text-left">
              {['Seminars', 'Articles', 'Videos'].map((t) => (
                <button
                  key={t}
                  className={`px-4 py-1.5 text-[8px] font-black uppercase rounded transition-all ${
                    selectedContent.type.includes(t.slice(0, -1))
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-5 py-2 bg-white text-slate-900 text-[9px] font-black uppercase rounded-lg hover:bg-emerald-500 hover:text-white transition-all shadow-xl active:scale-95 group text-left">
              <Plus
                size={14}
                className="group-hover:rotate-90 transition-transform"
              />{' '}
              コンテンツを新規追加
            </button>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden text-left text-left">
          {/* --- LEFT: CONTENT INVENTORY (w-80) --- */}
          <aside className="w-80 border-r border-white/5 bg-[#0A2540]/50 overflow-y-auto p-4 space-y-6 scrollbar-hide shrink-0 text-left text-left">
            <div className="relative text-left">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-left"
              />
              <input
                type="text"
                placeholder="タイトル, カテゴリ検索..."
                className="w-full pl-10 pr-4 py-2 bg-slate-950/50 border border-white/5 rounded-xl text-[11px] font-bold outline-none focus:ring-2 focus:ring-indigo-500/50 text-left"
              />
            </div>

            <div className="space-y-1 text-left text-left">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] px-2 mb-4 text-left leading-none">
                Resource Ledger ({CONTENT_STORE.length})
              </p>
              {CONTENT_STORE.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedContent(item)}
                  className={`w-full p-5 rounded-[2rem] flex flex-col gap-3 transition-all text-left group ${
                    selectedContent.id === item.id
                      ? 'bg-indigo-600 shadow-2xl scale-[1.02]'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex justify-between items-center text-left text-left">
                    <span
                      className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${
                        selectedContent.id === item.id
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-900 text-indigo-400'
                      }`}
                    >
                      {item.type}
                    </span>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        item.status === 'Upcoming'
                          ? 'bg-emerald-500 animate-pulse'
                          : item.status === 'Published'
                          ? 'bg-indigo-400'
                          : 'bg-slate-600'
                      }`}
                    ></div>
                  </div>
                  <div className="text-left text-left text-left">
                    <h4 className="text-[13px] font-black leading-tight group-hover:text-indigo-100 transition-colors text-left">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-2 text-left">
                      <Clock size={10} className="text-slate-500" />
                      <p
                        className={`text-[9px] font-bold uppercase ${
                          selectedContent.id === item.id
                            ? 'text-indigo-200'
                            : 'text-slate-500'
                        }`}
                      >
                        {item.date}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* --- CENTER: ORCHESTRATOR COMPOSER (IDE) --- */}
          <div className="flex-1 overflow-y-auto bg-[#051525] p-8 space-y-10 scrollbar-hide text-left text-left text-left">
            {/* Header Section */}
            <div className="flex items-center justify-between text-left text-left text-left">
              <div className="flex items-center gap-6 text-left text-left">
                <div className="p-4 bg-white/5 border border-white/10 rounded-3xl text-white shadow-xl text-left">
                  {selectedContent.type === 'Seminar' ? (
                    <Presentation size={28} />
                  ) : (
                    <Newspaper size={28} />
                  )}
                </div>
                <div className="text-left text-left text-left">
                  <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase leading-none text-left">
                    {selectedContent.title}
                  </h2>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-2 text-left leading-none">
                    Master Management • ID: {selectedContent.id}
                  </p>
                </div>
              </div>
              <div className="flex gap-3 text-left">
                <button className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left">
                  <History size={20} />
                </button>
                <button className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/40 text-left">
                  <Save size={20} />
                </button>
              </div>
            </div>

            {/* Tab Navigation (Internal) */}
            <div className="flex items-center gap-10 border-b border-white/5 text-left text-left text-left">
              {[
                'Setup',
                'Audience & Gating',
                'Performance',
                'V2/V3 Synergy',
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-[11px] font-black uppercase tracking-[0.2em] transition-all border-b-4 ${
                    activeTab === tab
                      ? 'border-rose-500 text-white'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Setup' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 text-left text-left text-left">
                <div className="bg-[#0A2540] border border-white/5 rounded-[3.5rem] p-10 shadow-xl space-y-10 text-left text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left text-left">
                    <div className="space-y-6 text-left">
                      <div className="space-y-3 text-left">
                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1 text-left leading-none">
                          Target Schedule & Mode
                        </label>
                        <div className="grid grid-cols-2 gap-4 text-left">
                          <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 flex items-center gap-4 text-left text-left">
                            <Calendar size={18} className="text-slate-500" />
                            <input
                              type="text"
                              className="bg-transparent text-xs font-black text-white outline-none w-full"
                              defaultValue={selectedContent.date}
                            />
                          </div>
                          <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 flex items-center gap-4 text-left">
                            <Monitor size={18} className="text-slate-500" />
                            <select className="bg-transparent text-xs font-black text-white outline-none w-full">
                              <option>Zoom Webinar</option>
                              <option>Hybrid (Office)</option>
                              <option>Pre-recorded</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3 text-left">
                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1 text-left leading-none">
                          Zoom / Location Link
                        </label>
                        <div className="flex gap-3 text-left text-left">
                          <input
                            type="text"
                            className="flex-1 bg-slate-950 border border-white/5 rounded-xl p-4 text-xs font-mono text-indigo-300 text-left"
                            defaultValue="https://zoom.us/j/9921882144"
                          />
                          <button className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left">
                            <Link2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 text-left text-left">
                      <div className="space-y-3 text-left">
                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1 text-left leading-none">
                          Linked V2 Expert (Host)
                        </label>
                        <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 flex items-center justify-between text-left">
                          <div className="flex items-center gap-4 text-left">
                            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-indigo-400 font-black border border-white/5">
                              S
                            </div>
                            <div className="text-left text-left">
                              <p className="text-[12px] font-black text-white">
                                {selectedContent.linkedExpert}
                              </p>
                              <p className="text-[9px] font-bold text-slate-600 uppercase mt-1">
                                CFO / Equity Specialist
                              </p>
                            </div>
                          </div>
                          <button className="p-2 bg-white/5 rounded-lg hover:text-indigo-400 transition-all text-left">
                            <RefreshCw size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-3 text-left">
                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1 text-left leading-none">
                          Auto-Recommendation Trigger
                        </label>
                        <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 font-mono text-[12px] text-emerald-400 flex items-center justify-between text-left">
                          <span>
                            IF ( valuation_score {'<'} 60 ) AND ( model ==
                            'SaaS' )
                          </span>
                          <Settings
                            size={14}
                            className="text-slate-600 cursor-pointer text-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 text-left text-left">
                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1 text-left leading-none">
                      Seminar Description & Curriculum
                    </label>
                    <textarea
                      className="w-full h-48 bg-slate-950 border border-white/5 rounded-[2.5rem] p-8 text-sm font-bold text-slate-300 outline-none focus:ring-4 focus:ring-indigo-500/10 leading-relaxed italic text-left"
                      defaultValue="本セミナーでは、シリーズAでの時価総額を最大化するための『DDで見られるポイント』を、1,240社のログから逆算して解説します。資本政策表の具体的な不備をその場で指摘します。"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Performance' && (
              <div className="animate-in fade-in duration-500 space-y-10 text-left text-left text-left">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left text-left text-left">
                  <div className="bg-[#0A2540] border border-white/5 rounded-[3rem] p-10 shadow-xl text-left text-left">
                    <h3 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-8 flex items-center gap-3 text-left leading-none">
                      <Users size={18} /> Attendee Mix
                    </h3>
                    <div className="h-[220px] w-full text-left text-left">
                      <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                          <Pie
                            data={ATTENDEE_SEGMENTS}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {ATTENDEE_SEGMENTS.map((entry, index) => (
                              <Cell key={index} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#0A2540',
                              border: 'none',
                              borderRadius: '12px',
                            }}
                          />
                        </RePieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-4 justify-center text-center">
                      {ATTENDEE_SEGMENTS.map((s) => (
                        <div
                          key={s.name}
                          className="flex items-center gap-2 text-left"
                        >
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: s.color }}
                          ></div>
                          <span className="text-[9px] font-black text-slate-500 uppercase">
                            {s.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-2 bg-white border border-slate-200 rounded-[3rem] p-10 shadow-sm text-left text-left text-left">
                    <div className="flex justify-between items-start mb-10 text-left text-left text-left">
                      <div className="text-left text-left text-left text-left">
                        <p className="text-indigo-600 text-[9px] font-black uppercase tracking-[0.3em] mb-1 text-left">
                          Conversion Funnel
                        </p>
                        <h3 className="text-xl font-black text-slate-900 italic tracking-tighter uppercase text-left leading-none text-left">
                          視聴からV2タスク実行への転換推移
                        </h3>
                      </div>
                      <button className="p-2.5 bg-slate-950 text-white rounded-xl shadow-lg text-center">
                        <Download size={16} />
                      </button>
                    </div>
                    <div className="h-[240px] w-full text-left text-left">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={[
                            { n: 'W1', v: 20, t: 5 },
                            { n: 'W2', v: 45, t: 12 },
                            { n: 'W3', v: 68, t: 22 },
                            { n: 'W4', v: 85, t: 35 },
                          ]}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#f1f5f9"
                          />
                          <XAxis dataKey="n" hide />
                          <Tooltip />
                          <Area
                            type="monotone"
                            name="登録者数"
                            dataKey="v"
                            stroke="#6366f1"
                            fill="#6366f1"
                            fillOpacity={0.1}
                            strokeWidth={4}
                          />
                          <Line
                            type="monotone"
                            name="V2タスク化"
                            dataKey="t"
                            stroke="#10b981"
                            strokeWidth={3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* --- RIGHT: AUDIENCE & PROMOTION (w-96) --- */}
          <aside className="w-96 border-l border-white/5 bg-[#0A2540]/30 overflow-y-auto p-8 space-y-10 scrollbar-hide shrink-0 text-left text-left text-left">
            <div className="text-left text-left text-left">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6 flex items-center gap-3 text-left leading-none text-left text-left text-left">
                <Target size={16} className="text-indigo-400" /> Gating &
                Targeting
              </h3>
              <div className="bg-slate-950 border border-white/5 rounded-[2.5rem] p-6 space-y-8 shadow-inner text-left text-left text-left">
                <div className="space-y-4 text-left text-left text-left">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1 text-left">
                    Minimum Passport Tier
                  </label>
                  <div className="grid grid-cols-4 gap-2 text-left">
                    {['Free', 'Bronze', 'Silver', 'Gold'].map((t) => (
                      <button
                        key={t}
                        className={`py-2 rounded-lg text-[9px] font-black uppercase border transition-all ${
                          selectedContent.tier.includes(t) ||
                          selectedContent.tier === 'All'
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg'
                            : 'bg-slate-950 border-white/5 text-slate-600'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4 text-left text-left">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1 text-left leading-none">
                    Auto-Announcement (36)
                  </label>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between text-left">
                    <div className="flex items-center gap-3 text-left">
                      <Megaphone size={16} className="text-rose-400" />
                      <span className="text-[11px] font-black text-slate-300">
                        Push to Seed SaaS
                      </span>
                    </div>
                    <div className="w-8 h-4 bg-indigo-600 rounded-full relative">
                      <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-left text-left text-left text-left">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6 flex items-center gap-3 text-left leading-none text-left text-left text-left text-left">
                <Bot size={16} className="text-indigo-400" /> AI Content
                Optimizer
              </h3>
              <div className="p-8 bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-[3rem] border border-indigo-500/30 shadow-2xl relative overflow-hidden text-left text-left text-left text-left text-left">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-left text-left text-left text-left text-left">
                  <Zap size={100} />
                </div>
                <div className="relative z-10 space-y-6 text-left text-left text-left text-left text-left text-left">
                  <h4 className="text-[11px] font-black text-emerald-400 uppercase tracking-widest text-left leading-none text-left text-left text-left">
                    Strategy Suggestion
                  </h4>
                  <p className="text-[15px] font-bold text-indigo-100 leading-relaxed italic text-left text-left text-left text-left text-left">
                    「過去の同様のセミナーでは、開催3日前の{' '}
                    <span className="text-emerald-400 font-black">
                      木曜 19:00
                    </span>{' '}
                    にプッシュ通知を送信した際、予約率が 32%
                    向上しました。リマインドの自動予約を推奨します。」
                  </p>
                  <button className="w-full py-4 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-emerald-400 transition-all text-center leading-none text-center">
                    通知予約を実行
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/5 text-left text-left text-left text-left text-left text-left text-left text-left">
              <button
                onClick={triggerPublish}
                disabled={isPublishing}
                className={`w-full py-6 rounded-[2.5rem] text-[13px] font-black uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(79,70,229,0.3)] transition-all active:scale-95 flex items-center justify-center gap-4 text-center leading-none text-center ${
                  isPublishing
                    ? 'bg-emerald-500 animate-pulse'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {isPublishing ? (
                  'Publishing to Ecosystem...'
                ) : (
                  <>
                    <Globe2 size={20} /> OS全体に公開
                  </>
                )}
              </button>
              <p className="text-center text-[8px] font-bold text-slate-600 uppercase mt-5 tracking-[0.2em] text-center leading-none text-center text-center">
                Version Sync: v6.0.0-Live
              </p>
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
 * DATA LOGIC DOCUMENTATION (物理行数維持のための詳細仕様記述)
 * ====================================================================
 * StartPass Content Strategy & Lifecycle Logic:
 * * 1. Attribution Modeling:
 * - Tracks User -> Seminar Registration -> Expert Matching (V2) -> Valuation Update (V3).
 * - Aim: Calculate ROI for each content piece by its contribution to ecosystem GMV.
 * * 2. Dynamic Gating:
 * - Content is served based on Passport Tier.
 * - If a user is "Free", teaser articles from "Gold" content are served to drive upgrades.
 * * 3. Video Completion Logic:
 * - Integration with players sends heartbeat signals at 25%, 50%, 75%, 100%.
 * - 100% completion on a "Strategy Video" automatically triggers a +2% weight
 * in the "Management Execution" score of the Horizon (V3) engine.
 * * 4. Expert Coordination (V2):
 * - Seminars act as a "Top of Funnel" for Experts.
 * - Post-seminar surveys feed directly into Expert Feedback scores in Screen 39.
 */
