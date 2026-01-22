import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  MessageSquare,
  FileText,
  Copy,
  Download,
  Sparkles,
  Send,
  Paperclip,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

export default function TaskDetailPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('guide');
  const { id } = useParams();

  const task = {
    id: id || 'T-02',
    issueTitle: 'シリーズAに向けた資本政策のシミュレーション',
    title: '事業計画に基づくバリュエーションの仮定',
    deadline: '2025/12/25',
    steps: [
      { id: 1, text: '過去3年間の売上成長率の集計', completed: true },
      {
        id: 2,
        text: '今後5年間のSaaSメトリクス(Churn, ARPU)の予測',
        completed: false,
      },
      { id: 3, text: '類似上場企業のマルチプル調査', completed: false },
    ],
    aiDraft:
      '【バリュエーション仮定案】\nARR ¥200M に対する Multiple 8x〜10x を適用。直近3ヶ月の成長率 15%/月 を維持と仮定。',
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden text-left">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 shrink-0">
          <div className="flex items-center gap-6">
            <Link
              to="/issue-detail/FI-01"
              className="p-2 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </Link>
            <div>
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em]">
                {task.issueTitle}
              </span>
              <h1 className="text-lg font-black text-slate-900">
                {task.title}
              </h1>
            </div>
          </div>
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-sm shadow-xl">
            完了としてマーク
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-12 scrollbar-hide">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex gap-8 border-b border-slate-200 px-2">
                {['guide', 'draft'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-xs font-black uppercase tracking-widest relative ${
                      activeTab === tab ? 'text-emerald-500' : 'text-slate-400'
                    }`}
                  >
                    {tab === 'guide' ? 'Execution Guide' : 'AI Draft'}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-full" />
                    )}
                  </button>
                ))}
              </div>

              {activeTab === 'guide' && (
                <section className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center gap-2 font-mono">
                    <Sparkles className="w-4 h-4 text-emerald-500" /> AI
                    Execution Guide
                  </h3>
                  <div className="space-y-6">
                    {task.steps.map((step) => (
                      <div
                        key={step.id}
                        className="flex items-start gap-4 group cursor-pointer"
                      >
                        {step.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-200 group-hover:text-emerald-300" />
                        )}
                        <p
                          className={`text-sm font-bold ${
                            step.completed
                              ? 'text-slate-400 line-through'
                              : 'text-slate-700'
                          }`}
                        >
                          {step.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
              {activeTab === 'draft' && (
                <section className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-black text-white uppercase tracking-widest font-mono italic">
                      AI Generated Draft
                    </h3>
                    <button className="p-2 bg-white/5 text-slate-400 rounded-lg hover:text-white transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 font-mono text-sm text-slate-300 leading-relaxed whitespace-pre-wrap italic">
                    {task.aiDraft}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-8">
              <section className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col h-[500px]">
                <div className="p-6 border-b border-slate-50">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" /> Discussion Log
                  </h3>
                </div>
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  <div className="flex flex-col items-start max-w-[80%]">
                    <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none italic text-[11px] font-bold">
                      前回のマルチプルはどれくらいでしたか？
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase italic ml-1">
                      CFO - 12:40
                    </span>
                  </div>
                  <div className="flex flex-col items-end ml-auto max-w-[80%] text-right">
                    <div className="bg-emerald-500 p-4 rounded-2xl rounded-tr-none text-white italic text-[11px] font-bold">
                      6.5xでした。今回は8x以上を狙いましょう。
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase italic mr-1">
                      CEO - 13:05
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 rounded-b-[2.5rem]">
                  <div className="bg-white rounded-xl border border-slate-200 p-2 flex items-center gap-2 shadow-sm">
                    <button className="p-1.5 text-slate-400 hover:text-emerald-500">
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <input
                      type="text"
                      placeholder="AIやチームに相談..."
                      className="flex-1 bg-transparent text-xs font-bold outline-none"
                    />
                    <button className="p-1.5 bg-slate-900 text-white rounded-lg shadow-lg shadow-slate-900/10">
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
