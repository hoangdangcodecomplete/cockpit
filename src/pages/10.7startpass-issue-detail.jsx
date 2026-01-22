import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  FileText,
  Share2,
  TrendingDown,
  Clock,
  Zap,
  ChevronRight,
  Star,
  AlertTriangle,
  Target,
} from 'lucide-react';

export default function IssueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- 10.6 と整合性のある リアルな経営課題データ ---
  const issuesRaw = [
    {
      id: 'ISS-001',
      category: '財務',
      title: '外注費の異常騰貴によるバーンレート上昇',
      description:
        '開発委託費が予算比140%で推移。このままだとシリーズA前のデッド調達が必要。',
      priority: 1,
      aiScore: 5,
      createdAt: '2025-11-01',
      isCompleted: false,
      isTrustPassSynced: true,
      impact: '年間 ¥2,160万の利益圧迫',
      runwayImpact: '2.1ヶ月短縮',
      tasks: [
        {
          id: 'TSK-101',
          title: '開発外注先3社との契約条件見直し交渉',
          status: 'IN_PROGRESS',
        },
        {
          id: 'TSK-102',
          title: '内製化シミュレーションの作成',
          status: 'DONE',
        },
        {
          id: 'TSK-103',
          title: '担当VCへの進捗報告と資金繰り修正案の提示',
          status: 'TODO',
        },
      ],
    },
    {
      id: 'ISS-031',
      category: '財務',
      title: '【重要】12月度の中間納税資金が不足',
      description:
        '消費税の積立が不足。至急、資金繰り表を更新し銀行に予実報告を行う必要あり。',
      priority: 1,
      aiScore: 5,
      createdAt: '2025-12-21',
      isCompleted: false,
      isTrustPassSynced: false,
      impact: '納税遅延による延滞税発生',
      runwayImpact: '信用毀損リスク大',
      tasks: [
        {
          id: 'TSK-311',
          title: '納税充当金の再計算とキャッシュフロー反映',
          status: 'TODO',
        },
        {
          id: 'TSK-312',
          title: 'メインバンク担当者への資金状況説明',
          status: 'TODO',
        },
      ],
    },
    {
      id: 'ISS-002',
      category: 'ユニットエコノミクス',
      title: 'SMB層のチャーンレートが4.5%へ急増',
      description: '導入3ヶ月以内の解約が頻発。LTV/CACが0.8xへ悪化。',
      priority: 1,
      aiScore: 4,
      createdAt: '2025-11-05',
      isCompleted: false,
      isTrustPassSynced: true,
      impact: '月間収益減少 ¥120万',
      runwayImpact: '成長率鈍化 15%',
      tasks: [
        {
          id: 'TSK-201',
          title: '解約理由のN-1インタビュー実施(5社)',
          status: 'DONE',
        },
        {
          id: 'TSK-202',
          title: 'プロダクトチュートリアルの即時改修',
          status: 'IN_PROGRESS',
        },
      ],
    },
  ];

  // URLのIDに基づいて課題を抽出（見つからない場合はISS-001を表示）
  const currentIssue = useMemo(() => {
    return issuesRaw.find((iss) => iss.id === id) || issuesRaw[0];
  }, [id]);

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden text-left">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/action-center')}
              className="p-2 hover:bg-slate-50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
            </button>
            <div className="flex items-center gap-3">
              <h1 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">
                経営課題分析
              </h1>
              <span className="text-[10px] font-bold text-slate-300">
                #{currentIssue.id}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-600 transition-all">
              <Share2 className="w-3 h-3" /> 外部(VC/銀行)共有リンク
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 左メインエリア */}
            <div className="lg:col-span-8 space-y-8">
              {/* 課題サマリー */}
              <section className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm text-left">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < currentIssue.aiScore
                              ? 'fill-amber-400'
                              : 'text-slate-100'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded-lg uppercase tracking-widest border border-rose-100">
                      AI Impact: {currentIssue.aiScore}.0
                    </span>
                  </div>
                  <div className="text-[10px] font-black text-slate-400 uppercase bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    Category: {currentIssue.category}
                  </div>
                </div>

                <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-4">
                  {currentIssue.title}
                </h2>
                <p className="text-sm font-bold text-slate-500 leading-relaxed mb-10">
                  {currentIssue.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-rose-50 rounded-[2rem] border border-rose-100 flex items-center gap-6">
                    <TrendingDown className="w-10 h-10 text-rose-500" />
                    <div className="text-left">
                      <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">
                        予測される負債・インパクト
                      </p>
                      <p className="text-xl font-black text-rose-600">
                        {currentIssue.impact}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-900 rounded-[2rem] border border-slate-800 flex items-center gap-6">
                    <Zap className="w-10 h-10 text-indigo-400" />
                    <div className="text-left">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        ランウェイへの影響
                      </p>
                      <p className="text-xl font-black text-white">
                        {currentIssue.runwayImpact}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 紐づくタスク一覧 */}
              <section className="space-y-4 text-left">
                <div className="flex items-center justify-between px-4">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                    実行アクションプラン (Tasks)
                  </h3>
                </div>
                {currentIssue.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center justify-between group hover:border-indigo-300 transition-all cursor-pointer"
                    onClick={() => navigate(`/task-detail/${task.id}`)}
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          task.status === 'DONE'
                            ? 'bg-emerald-500 border-emerald-500'
                            : 'border-slate-200 group-hover:border-indigo-500'
                        }`}
                      >
                        {task.status === 'DONE' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                        )}
                      </div>
                      <span
                        className={`text-[13px] font-black ${
                          task.status === 'DONE'
                            ? 'text-slate-300 line-through'
                            : 'text-slate-700'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-transform group-hover:translate-x-1" />
                  </div>
                ))}
              </section>
            </div>

            {/* 右サイドバー：TrustPass & Timeline */}
            <div className="lg:col-span-4 space-y-6 text-left">
              {/* TrustPass V2 Widget */}
              <div className="bg-slate-900 rounded-[2.5rem] p-8 border border-indigo-500/30 relative overflow-hidden shadow-2xl text-left">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-white">
                  <ShieldCheck className="w-24 h-24" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-white text-xs font-black uppercase tracking-[0.2em]">
                      TrustPass V2 連携
                    </h4>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-slate-400 text-[9px] font-black uppercase mb-1">
                        担当監査専門家 / VC
                      </p>
                      <p className="text-white text-xs font-black italic">
                        佐藤 健太 (StartPass Capital)
                      </p>
                    </div>

                    <div className="p-5 bg-indigo-500/20 rounded-2xl border border-indigo-500/40 space-y-3">
                      <div className="flex items-center gap-2 text-indigo-400">
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase">
                          監査フィードバック
                        </span>
                      </div>
                      <p className="text-white text-[11px] font-bold leading-relaxed italic">
                        {currentIssue.isTrustPassSynced
                          ? '「削減計画は確認しました。実行後の試算表をV2へ同期してください。それで監査承認となります。」'
                          : '「未同期の課題です。専門家の助言が必要な場合は同期ボタンを有効にしてください。」'}
                      </p>
                    </div>

                    <button className="w-full py-4 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl font-bold">
                      TrustPass V2 で監査詳細を見る
                    </button>
                  </div>
                </div>
              </div>

              {/* 分析エビデンス */}
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm text-left">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Target className="w-4 h-4" /> 分析エビデンス (Evidence)
                </h4>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-black text-indigo-500">
                        ZeroInput Data
                      </span>
                      <span className="text-[8px] font-bold text-slate-400">
                        2025.12.21 Sync
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-600 leading-tight">
                      11月度 外注費総額: ¥580万 (予算比 145%)
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-black text-indigo-500">
                        Slack Analysis
                      </span>
                      <span className="text-[8px] font-bold text-slate-400">
                        2025.12.20 Analysis
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-600 leading-tight">
                      開発チーム内での「リソース不足」「納期」のキーワード出現率が前月比
                      3.2倍
                    </p>
                  </div>
                </div>
              </div>

              {/* ログ */}
              <div className="px-8 space-y-4 border-l border-slate-100 ml-4">
                <div className="relative">
                  <div className="absolute -left-[37px] top-1.5 w-3 h-3 bg-indigo-500 rounded-full border-2 border-white shadow-sm" />
                  <p className="text-[10px] font-black text-slate-900 uppercase">
                    課題検出
                  </p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">
                    2025.12.21 11:45
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[37px] top-1.5 w-3 h-3 bg-slate-200 rounded-full border-2 border-white shadow-sm" />
                  <p className="text-[10px] font-black text-slate-400 uppercase">
                    アクション開始
                  </p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">
                    ---
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// アイコンヘルパー（Lucideにない場合や念のためのローカル定義は不要だが、呼び出し側で安全に使うため）
const StarIcon = () => <Star className="w-4 h-4 fill-amber-400" />;
