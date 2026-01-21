import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  MessageSquare,
  Users,
  Zap,
  Bot,
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  Calendar,
  FileText,
  Download,
  Share2,
  MoreVertical,
  Plus,
  ChevronRight,
  Layout,
  ListChecks,
  Award,
  Target,
  Flame,
  ShieldCheck,
  Presentation,
  Settings,
  Save,
  Send,
  ArrowRight,
  MousePointer2,
  HelpCircle,
  History,
  BarChart3,
  RefreshCw,
  FileSignature,
  Layers,
  ZapOff,
  CheckSquare,
  Search,
  Lightbulb,
  Activity,
  Archive,
  BookOpen,
  Cloud,
  Link,
  Scale,
  Timer,
  Bookmark,
  StickyNote,
  PenTool,
  ChevronDown,
  User,
  Volume2,
  Play,
  Pause,
  Headphones,
  FileCheck,
  Shield,
  ExternalLink,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

// ==========================================
// 1. 定数・データ定義
// ==========================================

const TRANSCRIPT_MOCK = [
  {
    speaker: '山田 CEO',
    time: '10:05',
    text: '本日の定例を開始します。まず、10.4で検知された解約率1.8%という数値。これは看過できません。',
  },
  {
    speaker: '佐藤 CTO',
    time: '10:07',
    text: 'V1.8のUI改修以降、特定のスマホ機種でオンボーディングの離脱率が急増していることが原因です。',
  },
  {
    speaker: '山田 CEO',
    time: '10:12',
    text: '佐藤さん、UIの即時修正タスクを10.6へ登録し、来週末までにリリースの目処は立ちますか？',
  },
  {
    speaker: '佐藤 CTO',
    time: '10:14',
    text: 'はい。開発リソースを調整し、最優先で対応します。',
  },
  {
    speaker: '田中 財務',
    time: '10:25',
    text: '18-7のインパクト可視化に基づき、浮いたAWSコスト30万円を広告費に追加配分してはどうでしょう。',
  },
  {
    speaker: '山田 CEO',
    time: '10:28',
    text: '良いですね。解約対策と並行して、獲得チャネルのテストも行いましょう。',
  },
];

const EXTRACTED_DECISIONS = [
  {
    id: 'DEC-01',
    title: '解約率改善に向けたUI緊急修正',
    owner: '佐藤',
    deadline: '2026.01.05',
    status: 'Synced',
    importance: 'Critical',
  },
  {
    id: 'DEC-02',
    title: '広告予算への30万円追加配分（18-7連携）',
    owner: '田中',
    deadline: '2025.12.28',
    status: 'Pending',
    importance: 'High',
  },
  {
    id: 'DEC-03',
    title: 'シリーズAに向けたガバナンス資料整備',
    owner: '山田',
    deadline: '2026.01.12',
    status: 'Synced',
    importance: 'Medium',
  },
];

export default function MeetingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'transcript' | 'decisions'
  const [isSyncing, setIsSyncing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // 同期シミュレーション
  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden text-left text-left">
        {/* --- Header (API同期ステータス付き) --- */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30 shadow-sm text-left text-left text-left">
          <div className="flex items-center gap-6 text-left">
            <button
              onClick={() => navigate('/meeting-agenda')}
              className="p-2 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100 text-left"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="text-left">
              <h1 className="text-sm font-black tracking-widest text-slate-900 uppercase italic leading-none flex items-center gap-3">
                <Bookmark size={18} className="text-indigo-600" /> Session
                Detail & Minutes Archive
              </h1>
              <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest text-left text-left">
                Governance Log: {id || 'MTG-20251226'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-left">
            <div className="flex items-center gap-3 px-5 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl shadow-sm">
              <Cloud size={16} className={isSyncing ? 'animate-spin' : ''} />
              <span className="text-[10px] font-black uppercase italic leading-none">
                Synced with Gemini (Google Meet)
              </span>
            </div>
            <button
              onClick={triggerSync}
              className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:text-indigo-600 border border-slate-200 transition-all"
            >
              <RefreshCw size={18} />
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:bg-indigo-600 active:scale-95 transition-all text-left">
              <Download size={14} /> PDF 議事録を出力
            </button>
          </div>
        </header>

        {/* --- Sub-Tab Navigation --- */}
        <div className="bg-white border-b border-slate-100 h-16 flex items-center px-10 gap-12 shrink-0 z-20 text-left text-left text-left">
          {['summary', 'transcript', 'decisions'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-full border-b-[3px] text-[12px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 ${
                activeTab === tab
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab === 'summary' && <Sparkles size={16} />}
              {tab === 'transcript' && <FileText size={16} />}
              {tab === 'decisions' && <CheckSquare size={16} />}
              {tab === 'summary'
                ? 'AI Executive Summary'
                : tab === 'transcript'
                ? 'Full Transcript'
                : 'Board Decisions'}
            </button>
          ))}
        </div>

        <main className="flex-1 overflow-y-auto p-12 space-y-12 scrollbar-hide text-left text-left text-left">
          <div className="grid grid-cols-12 gap-12 text-left">
            {/* メインコンテンツエリア */}
            <div className="col-span-8 space-y-12 text-left">
              {activeTab === 'summary' && (
                <div className="space-y-12 animate-in fade-in slide-in-from-top-4 duration-700 text-left text-left text-left">
                  {/* AI 経営サマリー */}
                  <section className="bg-[#0F172A] rounded-[4.5rem] p-14 text-white relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] border-b-[24px] border-indigo-600 text-left">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[150px] rounded-full -mr-64 -mt-64 text-left"></div>
                    <div className="relative z-10 text-left text-left text-left text-left">
                      <div className="flex items-center gap-6 mb-12 text-left">
                        <div className="p-5 bg-indigo-600 rounded-[2rem] shadow-2xl ring-8 ring-white/5 text-left text-left text-left">
                          <Sparkles size={32} />
                        </div>
                        <div className="text-left text-left text-left">
                          <p className="text-indigo-400 text-[12px] font-black uppercase tracking-[0.4em] mb-1">
                            Boardroom Insight
                          </p>
                          <h4 className="text-3xl font-black uppercase italic tracking-widest text-left text-left">
                            AI Executive Minute
                          </h4>
                        </div>
                      </div>
                      <div className="space-y-10 text-left text-left text-left">
                        <p className="text-[22px] font-bold text-slate-200 leading-relaxed italic text-left text-left">
                          「今回の会議では、10.4で検知された解約率上昇（1.8%）を最優先議題とし、佐藤CTO主導によるオンボーディングUIの緊急修正を決定。来週末までに解決することで解約率を1.2%へ改善する目標で合意しました。」
                        </p>
                        <div className="grid grid-cols-2 gap-8 text-left text-left text-left">
                          <div className="p-8 bg-white/5 rounded-[3rem] border border-white/10 text-left text-left">
                            <p className="text-indigo-400 text-[11px] font-black uppercase mb-4 text-left">
                              Strategic Lift
                            </p>
                            <p className="text-[15px] font-bold text-slate-300 italic text-left">
                              新規獲得チャネルのCPAが前月比15%低下。18-7の削減コストをここへ集中投下することでトラクションを最大化します。
                            </p>
                          </div>
                          <div className="p-8 bg-rose-500/10 rounded-[3rem] border border-rose-500/20 text-left text-left">
                            <p className="text-rose-400 text-[11px] font-black uppercase mb-4 text-left">
                              Critical Risk
                            </p>
                            <p className="text-[15px] font-bold text-slate-300 italic text-left">
                              SO発行に伴う事務処理が10.5カレンダーの期限を2日超過。ガバナンス評価への影響を防ぐため即時完了が必要です。
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 会議の盛り上がりタイムライン (議論の密度) */}
                  <div className="p-12 bg-white border border-slate-200 rounded-[4rem] shadow-sm text-left">
                    <div className="flex justify-between items-center mb-12 text-left">
                      <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3 text-left">
                        <Activity size={20} className="text-indigo-600" />{' '}
                        Discussion Flow Intensity
                      </h4>
                      <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-50 rounded-xl text-[10px] font-black text-slate-400 border border-slate-100 uppercase">
                        Duration: 60:45
                      </div>
                    </div>
                    <div className="h-[240px] w-full text-left">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={[
                            { t: '0', v: 10 },
                            { t: '10', v: 45 },
                            { t: '20', v: 95 },
                            { t: '30', v: 70 },
                            { t: '40', v: 85 },
                            { t: '50', v: 40 },
                            { t: '60', v: 15 },
                          ]}
                        >
                          <defs>
                            <linearGradient
                              id="colorDisc"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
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
                            stroke="#f1f5f9"
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: '20px',
                              border: 'none',
                              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="v"
                            stroke="#6366f1"
                            fill="url(#colorDisc)"
                            strokeWidth={6}
                            animationDuration={3000}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'transcript' && (
                <section className="bg-white border border-slate-200 rounded-[4rem] p-14 shadow-sm animate-in fade-in duration-500 text-left text-left">
                  <div className="flex justify-between items-center mb-14 text-left">
                    <div className="text-left text-left">
                      <h4 className="text-[12px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-4 mb-2 text-left">
                        <FileText size={24} className="text-indigo-600" />{' '}
                        Synchronized Full Transcript
                      </h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase text-left text-left tracking-widest">
                        Transcription powered by Gemini Pro Vision v1.5
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-left">
                      <button className="p-4 bg-slate-50 text-slate-400 rounded-[1.8rem] hover:text-indigo-600 hover:bg-white border border-slate-100 transition-all shadow-sm">
                        <Search size={22} />
                      </button>
                      <button className="p-4 bg-slate-50 text-slate-400 rounded-[1.8rem] hover:text-indigo-600 hover:bg-white border border-slate-100 transition-all shadow-sm">
                        <Volume2 size={22} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-12 max-h-[900px] overflow-y-auto pr-10 scrollbar-hide text-left text-left">
                    {TRANSCRIPT_MOCK.map((msg, i) => (
                      <div
                        key={i}
                        className="flex gap-10 items-start group text-left text-left text-left"
                      >
                        <span className="text-[12px] font-black text-indigo-400 min-w-[80px] pt-1.5 opacity-40 group-hover:opacity-100 transition-all tracking-tighter text-left">
                          {msg.time}
                        </span>
                        <div className="text-left text-left text-left">
                          <div className="flex items-center gap-4 mb-3 text-left">
                            <div className="w-8 h-8 rounded-2xl bg-indigo-50 flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase border border-indigo-100 shadow-sm">
                              {msg.speaker.substring(0, 1)}
                            </div>
                            <p className="text-[14px] font-black text-slate-900 uppercase tracking-tighter text-left">
                              {msg.speaker}
                            </p>
                          </div>
                          <p className="text-[19px] font-medium text-slate-600 leading-relaxed text-left text-left text-left">
                            {msg.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeTab === 'decisions' && (
                <div className="space-y-10 animate-in fade-in duration-500 text-left text-left">
                  <div className="p-12 bg-white border border-slate-200 rounded-[4rem] shadow-sm text-left">
                    <div className="flex items-center justify-between mb-14 text-left">
                      <div className="flex items-center gap-6 text-left text-left text-left">
                        <div className="p-5 bg-emerald-100 text-emerald-600 rounded-[2rem] shadow-sm text-left">
                          <ListChecks size={32} />
                        </div>
                        <div className="text-left text-left text-left">
                          <h4 className="text-2xl font-black text-slate-900 uppercase tracking-widest italic text-left">
                            Decision Tracking
                          </h4>
                          <p className="text-[11px] font-bold text-slate-400 uppercase mt-1 tracking-widest text-left text-left">
                            Extracted actions from this session
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 text-left text-left">
                      {EXTRACTED_DECISIONS.map((dec, i) => (
                        <div
                          key={i}
                          className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 flex items-center justify-between group hover:border-indigo-400 transition-all shadow-sm text-left"
                        >
                          <div className="flex items-center gap-8 text-left">
                            <div
                              className={`p-5 rounded-[1.8rem] transition-all ${
                                dec.status === 'Synced'
                                  ? 'bg-emerald-100 text-emerald-600 shadow-inner'
                                  : 'bg-amber-100 text-amber-600 shadow-inner animate-pulse'
                              }`}
                            >
                              <CheckSquare size={28} />
                            </div>
                            <div className="text-left text-left">
                              <div className="flex items-center gap-3 mb-2 text-left">
                                <span
                                  className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                                    dec.importance === 'Critical'
                                      ? 'bg-rose-500 text-white'
                                      : 'bg-indigo-500 text-white'
                                  }`}
                                >
                                  {dec.importance}
                                </span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                  Decision ID: {dec.id}
                                </span>
                              </div>
                              <h4 className="text-[20px] font-black text-slate-900 leading-tight mb-3 text-left">
                                {dec.title}
                              </h4>
                              <div className="flex items-center gap-6 text-left">
                                <span className="text-[11px] font-bold text-slate-400 flex items-center gap-2 uppercase tracking-tighter">
                                  <User size={14} /> PIC: {dec.owner}
                                </span>
                                <span className="text-[11px] font-bold text-slate-400 flex items-center gap-2 uppercase tracking-tighter">
                                  <Clock size={14} /> Deadline: {dec.deadline}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-6 text-left">
                            <span
                              className={`text-[11px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest ${
                                dec.status === 'Synced'
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : 'bg-amber-50 text-amber-600'
                              }`}
                            >
                              {dec.status} to 10.6
                            </span>
                            <button className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                              <MoreVertical size={20} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => navigate('/tasks')}
                      className="w-full mt-12 py-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[3rem] text-[14px] font-black uppercase tracking-[0.3em] shadow-[0_20px_60px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-4 group active:scale-95 text-center"
                    >
                      決定事項をアクションセンター(10.6)へ物理同期{' '}
                      <ArrowRight
                        size={24}
                        className="group-hover:translate-x-3 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 右側：会議メタデータ ＆ ガバナンス証跡 */}
            <div className="col-span-4 space-y-10 text-left text-left">
              {/* ガバナンス評価証跡 */}
              <div className="p-12 bg-white border border-slate-200 rounded-[4rem] shadow-sm relative overflow-hidden text-left">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-10 flex items-center gap-3 text-left">
                  <Shield size={20} className="text-indigo-600" /> Governance
                  Ledger
                </h4>
                <div className="flex items-center gap-6 mb-10 text-left text-left">
                  <div className="w-20 h-20 bg-indigo-50 rounded-[2.2rem] flex items-center justify-center text-indigo-600 shadow-inner border border-indigo-100">
                    <FileSignature size={40} />
                  </div>
                  <div className="text-left text-left text-left">
                    <p className="text-2xl font-black text-slate-900 leading-none mb-2 text-left">
                      Certified Minute
                    </p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">
                      Digitally Signed & Audit-Ready
                    </p>
                  </div>
                </div>
                <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-6 text-left">
                  <div className="flex justify-between items-center text-left text-left text-left">
                    <span className="text-[12px] font-bold text-slate-500 uppercase tracking-tighter text-left">
                      Readiness Lift
                    </span>
                    <span className="text-[12px] font-black text-indigo-600 italic">
                      +15pt Impact
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-indigo-500 w-[85%] transition-all duration-[3000ms] ease-out"></div>
                  </div>
                  <p className="text-[11px] font-bold text-slate-400 leading-relaxed italic text-left text-left">
                    この議事録はデジタル署名済みです。投資家向けDDポータル(18-5)に自動的に反映され、調達準備度を底上げします。
                  </p>
                </div>
              </div>

              {/* Connectivity & API Monitor */}
              <div className="p-12 bg-[#0F172A] rounded-[4rem] text-white relative overflow-hidden shadow-2xl text-left text-left">
                <h4 className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mb-10 text-left">
                  System Integrations
                </h4>
                <div className="space-y-8 text-left text-left text-left">
                  <div className="flex items-center gap-6 text-left text-left">
                    <div className="p-4 bg-white/10 rounded-2xl text-white shadow-xl shadow-indigo-500/20">
                      <Headphones size={28} />
                    </div>
                    <div className="text-left text-left">
                      <p className="text-[16px] font-black text-white text-left">
                        Fricio Recording Sync
                      </p>
                      <div className="flex items-center gap-2 text-[10px] font-black text-emerald-400 uppercase tracking-tighter mt-1 text-left">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>{' '}
                        Live Connected
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-left text-left">
                    <div className="p-4 bg-white/5 rounded-2xl text-slate-500 shadow-inner">
                      <Link size={28} />
                    </div>
                    <div className="text-left text-left">
                      <p className="text-[16px] font-black text-slate-500 text-left">
                        Notion Workspace
                      </p>
                      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter mt-1 text-left">
                        Not Configured
                      </p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-12 py-5 bg-white text-slate-900 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.25em] hover:bg-indigo-50 transition-all shadow-xl active:scale-95 text-center">
                  API 連携を管理する
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .animate-in { animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
