import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Calendar,
  Clock,
  AlertCircle,
  Save,
  X,
  Bot,
  Sparkles,
  ShieldCheck,
  Landmark,
  Globe,
  FileText,
  ChevronRight,
  Zap,
  Target,
  Flame,
  Award,
  Link as LinkIcon,
  Info,
  ExternalLink,
  RefreshCw, // ★RefreshCwを追加
} from 'lucide-react';

// ==========================================
// 1. カテゴリー・テンプレート定義
// ==========================================
const CATEGORIES = {
  admin: {
    label: '事務・税務',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    icon: ShieldCheck,
    advice:
      '源泉税納付や社会保険の手続きは1日の遅れが融資や助成金の不採択に直結します。',
  },
  grant: {
    label: '補助金・調達',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    icon: Landmark,
    advice:
      '補助金は公募開始から締切までが短いため、事業計画書のドラフトは1ヶ月前から準備すべきです。',
  },
  event: {
    label: '成長・イベント',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-100',
    icon: Globe,
    advice:
      'ICCやIVSでのネットワーキング効果を最大化するため、事前に会いたい起業家をリストアップしましょう。',
  },
  internal: {
    label: '社内・ガバナンス',
    color: 'text-slate-600',
    bg: 'bg-slate-50',
    border: 'border-slate-100',
    icon: FileText,
    advice:
      '取締役会議事録の作成遅延は、後のDD（デューデリジェンス）で必ず指摘されます。',
  },
};

const TEMPLATES = [
  { title: '源泉所得税の納付', cat: 'admin', priority: 'high' },
  { title: '月次決算・V2データ同期', cat: 'admin', priority: 'high' },
  { title: 'アクセラレーター応募締切', cat: 'grant', priority: 'medium' },
  { title: 'ピッチデックの定例更新', cat: 'grant', priority: 'high' },
  { title: 'IVS/ICC 登壇準備', cat: 'event', priority: 'medium' },
];

// ==========================================
// 2. メインコンポーネント
// ==========================================
export default function CalendarAddEventPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    date: '2025-12-25',
    category: 'admin',
    priority: 'high',
    desc: '',
    googleSync: true,
  });

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* --- Header --- */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/calendar')}
              className="p-2 bg-slate-100 rounded-xl hover:bg-indigo-50 transition-all"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="text-left">
              <h1 className="text-sm font-black tracking-widest text-slate-900 uppercase italic leading-none">
                New Strategic Event
              </h1>
              <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">
                Add item to management timeline
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/calendar')}
              className="px-6 py-2.5 text-slate-400 text-[10px] font-black uppercase hover:text-slate-600 transition-all"
            >
              キャンセル
            </button>
            <button className="flex items-center gap-2 px-8 py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-600 transition-all shadow-xl">
              <Save size={16} /> 予定を確定する
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-hidden flex text-left">
          {/* 左側：入力フォーム */}
          <div className="flex-1 overflow-y-auto p-10 space-y-10 scrollbar-hide bg-white">
            {/* 1. クイックテンプレート */}
            <section className="text-left">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-500" /> Smart
                Templates
              </p>
              <div className="flex flex-wrap gap-2">
                {TEMPLATES.map((t, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        title: t.title,
                        category: t.cat,
                        priority: t.priority,
                      })
                    }
                    className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            </section>

            {/* 2. 基本情報入力 */}
            <section className="space-y-8">
              <div className="grid grid-cols-1 gap-6">
                <div className="text-left">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="予定の名称を入力..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-lg font-black text-slate-900 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                      Scheduled Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-700 outline-none"
                    />
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) =>
                        setFormData({ ...formData, priority: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-700 outline-none appearance-none"
                    >
                      <option value="high">High (Must Do)</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* カテゴリー選択 */}
              <div className="text-left">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">
                  Strategy Category
                </label>
                <div className="grid grid-cols-4 gap-4">
                  {Object.entries(CATEGORIES).map(([key, cat]) => (
                    <button
                      key={key}
                      onClick={() =>
                        setFormData({ ...formData, category: key })
                      }
                      className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 text-center ${
                        formData.category === key
                          ? `${cat.border} ${cat.bg} ring-4 ring-indigo-500/5`
                          : 'bg-white border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <cat.icon size={24} className={cat.color} />
                      <span
                        className={`text-[11px] font-black uppercase ${
                          formData.category === key
                            ? cat.color
                            : 'text-slate-400'
                        }`}
                      >
                        {cat.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-left">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                  Strategic Memo
                </label>
                <textarea
                  rows="4"
                  value={formData.desc}
                  onChange={(e) =>
                    setFormData({ ...formData, desc: e.target.value })
                  }
                  placeholder="この予定の背景や準備すべきことをメモ..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-6 py-6 font-bold text-slate-700 outline-none focus:border-indigo-500 transition-all"
                ></textarea>
              </div>

              {/* 同期設定 */}
              <div className="flex items-center justify-between p-6 bg-indigo-50/50 rounded-[2rem] border border-indigo-100">
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                    <RefreshCw size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-[12px] font-black text-slate-900">
                      Googleカレンダーに同期
                    </p>
                    <p className="text-[10px] font-bold text-slate-500">
                      この予定を個人のカレンダーにも反映させます。
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setFormData({
                      ...formData,
                      googleSync: !formData.googleSync,
                    })
                  }
                  className={`w-12 h-6 rounded-full relative transition-all shadow-inner ${
                    formData.googleSync ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${
                      formData.googleSync ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </section>
          </div>

          {/* 右側：AI経営参謀パネル */}
          <div className="w-[420px] bg-slate-900 flex flex-col relative text-left">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full -mr-16 -mt-16"></div>

            <div className="p-10 relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-10 text-left">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-violet-700 rounded-2xl text-white shadow-xl border border-white/10">
                  <Bot size={28} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    Strategic Advisor
                  </p>
                  <h3 className="text-xl font-black text-white italic tracking-tight">
                    AI 経営分析
                  </h3>
                </div>
              </div>

              <div className="space-y-8 flex-1">
                {/* 失敗回避アドバイス */}
                <div className="text-left">
                  <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Flame size={14} /> 失敗回避ガイド
                  </p>
                  <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 text-left">
                    <p className="text-[13px] font-bold text-slate-200 leading-relaxed italic">
                      {CATEGORIES[formData.category].advice}
                    </p>
                  </div>
                </div>

                {/* 調達準備度への影響 */}
                <div className="text-left">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Target size={14} /> Readiness Impact
                  </p>
                  <div className="p-8 bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 rounded-[2.5rem] border border-emerald-500/30 text-center">
                    <div className="text-5xl font-black text-emerald-400 italic tracking-tighter mb-2">
                      +5<span className="text-xs ml-1 uppercase">pt</span>
                    </div>
                    <p className="text-[10px] font-black text-emerald-300 uppercase">
                      このタスク完了で調達準備度が上昇
                    </p>
                  </div>
                </div>

                {/* 関連リンク */}
                <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                    Resources
                  </p>
                  <div className="space-y-3">
                    <button className="w-full p-4 bg-white/5 hover:bg-white/10 rounded-2xl flex items-center justify-between border border-white/5 transition-all">
                      <div className="flex items-center gap-3">
                        <FileText size={16} className="text-indigo-400" />
                        <span className="text-[11px] font-bold text-slate-300">
                          関連：登記申請マニュアル
                        </span>
                      </div>
                      <ExternalLink size={12} className="text-slate-500" />
                    </button>
                  </div>
                </div>
              </div>

              {/* V2代行依頼 */}
              <div className="mt-auto pt-10">
                <div className="p-6 bg-indigo-600 rounded-3xl text-left">
                  <p className="text-[11px] font-black text-white leading-tight mb-2">
                    「この事務作業を専門家に任せたい」
                  </p>
                  <p className="text-[9px] font-bold text-indigo-100 mb-4">
                    事務局（V2）に丸投げして、経営に集中しましょう。
                  </p>
                  <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all">
                    V2 事務局に代行を依頼
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        .animate-in { animation: slideIn 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
}
