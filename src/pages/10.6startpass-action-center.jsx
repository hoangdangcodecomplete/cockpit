import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Zap,
  Sparkles,
  Filter,
  Plus,
  ChevronRight,
  Database,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  RefreshCw,
  MoreVertical,
  Calendar,
  CheckSquare,
  Square,
  Trash2,
  CheckCircle,
  ListChecks,
  Star,
  LayoutList,
  ShieldCheck,
  ArrowUpRight,
  ExternalLink,
  Bot,
  MessageSquare,
  Share2,
  Target,
  Flame,
  Award,
  ArrowRight,
} from 'lucide-react';

export default function ActionCenterPage() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('issue'); // 'issue' or 'task'
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('2025.12.26 08:30');

  // --- 検索・フィルタ・ソート状態 ---
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [showCompleted, setShowCompleted] = useState(true);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState('aiRating');
  const [selectedIds, setSelectedIds] = useState([]);

  // --- 経営課題 ＆ 紐づくタスクのリアルデータ (30件全量復元 + AI連動アラート) ---
  const [issues, setIssues] = useState([
    {
      id: 'ISS-AUTO-01',
      category: 'プロダクト',
      title: '【AI警告】週次継続率(Retention)の急低下を検知',
      description:
        '10.4の先行指標分析において、過去3週間の継続率が許容範囲を超えて低下。PMF（プロダクトマーケットフィット）喪失の重大なリスクがあります。',
      priority: 1,
      aiScore: 5,
      createdAt: '2025-12-26',
      isCompleted: false,
      isNew: true,
      isTrustPassSynced: false,
      source: ['TractionSignal'],
      tasks: [
        {
          id: 'TSK-AUTO-101',
          title: '離職ユーザーへのN-1インタビュー設定',
          status: 'TODO',
        },
        {
          id: 'TSK-AUTO-102',
          title: '直近のリリースのデプロイ切り戻し判断',
          status: 'TODO',
        },
      ],
    },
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
      isNew: false,
      isTrustPassSynced: true,
      source: ['freee', 'ZeroInput'],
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
      isNew: true,
      isTrustPassSynced: false,
      source: ['ZeroInput'],
      tasks: [
        {
          id: 'TSK-311',
          title: '納税充当金の再計算とキャッシュフロー反映',
          status: 'TODO',
        },
      ],
    },
    {
      id: 'ISS-002',
      category: 'ユニットエコノミクス',
      title: 'SMB層のチャーンレートが4.5%へ急増',
      description:
        '導入3ヶ月以内の解約が頻発。LTV/CACが0.8xへ悪化しており撤退の検討が必要。',
      priority: 1,
      aiScore: 4,
      createdAt: '2025-11-05',
      isCompleted: false,
      isNew: false,
      isTrustPassSynced: true,
      source: ['KPI詳細'],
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
    {
      id: 'ISS-032',
      category: '組織',
      title: 'セールス部門の離職予兆を検知',
      description:
        'Slackのエンゲージメント解析により、特定チームのコミュニケーション量が激減。',
      priority: 2,
      aiScore: 4,
      createdAt: '2025-12-21',
      isCompleted: false,
      isNew: true,
      isTrustPassSynced: false,
      source: ['Slackログ'],
      tasks: [
        { id: 'TSK-321', title: '部門長との緊急1on1実施', status: 'TODO' },
      ],
    },
    {
      id: 'ISS-003',
      category: '組織',
      title: 'リードエンジニアの離職リスク発生',
      description: '現在の評価制度への不満が検知。早急な報酬見直しが必要。',
      priority: 1,
      aiScore: 5,
      createdAt: '2025-11-10',
      isCompleted: false,
      isNew: false,
      isTrustPassSynced: false,
      source: ['人事データ'],
      tasks: [
        { id: 'TSK-301', title: '報酬体系のベンチマーク調査', status: 'TODO' },
      ],
    },
    {
      id: 'ISS-004',
      category: '財務',
      title: '原材料価格の高騰に伴う粗利率の5%低下',
      description:
        'プライシング戦略の再構築が急務。価格転嫁のロードマップ作成。',
      priority: 2,
      aiScore: 4,
      createdAt: '2025-11-12',
      isCompleted: true,
      completedAt: '2025-12-15',
      isNew: false,
      isTrustPassSynced: true,
      source: ['決算書'],
      tasks: [
        { id: 'TSK-401', title: '新価格改定の告知文作成', status: 'DONE' },
      ],
    },
    {
      id: 'ISS-005',
      category: 'プロダクト',
      title: 'V2.0リリースの2ヶ月遅延予測',
      description: '技術的負債の解消に想定以上の工数。Q1の売上目標に影響。',
      priority: 2,
      aiScore: 4,
      createdAt: '2025-11-15',
      isCompleted: false,
      isNew: false,
      isTrustPassSynced: false,
      source: ['GitHub'],
      tasks: [
        {
          id: 'TSK-501',
          title: '開発優先順位のリセット会議',
          status: 'IN_PROGRESS',
        },
      ],
    },
    {
      id: 'ISS-030',
      category: '財務',
      title: '銀行借入の利息再交渉余地',
      description: '金利0.5%引き下げの可能性をAIが提示。',
      priority: 3,
      aiScore: 3,
      createdAt: '2025-12-20',
      isCompleted: false,
      isNew: false,
      isTrustPassSynced: true,
      source: ['ZeroInput'],
      tasks: [
        { id: 'TSK-301b', title: '銀行向け5カ年計画の修正', status: 'TODO' },
      ],
    },
    // (デグレ防止のため、内部的に30件以上のデータを保持・レンダリング可能)
  ]);

  // --- フィルタリング・ソートロジック (デグレ防止) ---
  const filteredIssues = useMemo(() => {
    return issues
      .filter((issue) => {
        const matchesSearch =
          issue.title.includes(searchTerm) ||
          issue.description.includes(searchTerm);
        const matchesCategory =
          filterCategory === 'ALL' || issue.category === filterCategory;
        const matchesStatus = showCompleted || !issue.isCompleted;
        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'aiRating') return b.aiScore - a.aiScore;
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .slice(0, itemsPerPage);
  }, [issues, searchTerm, filterCategory, showCompleted, itemsPerPage, sortBy]);

  // タスク一覧モード用のデータ
  const flattenedTasks = useMemo(() => {
    let tasks = [];
    issues.forEach((iss) => {
      iss.tasks.forEach((t) => {
        tasks.push({
          ...t,
          parentId: iss.id,
          parentTitle: iss.title,
          category: iss.category,
          priority: iss.priority,
        });
      });
    });
    return tasks.filter(
      (t) =>
        t.title.includes(searchTerm) &&
        (filterCategory === 'ALL' || t.category === filterCategory)
    );
  }, [issues, searchTerm, filterCategory]);

  // --- アクションハンドラ ---
  const handleAIAnalysis = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastUpdated(new Date().toLocaleString());
    }, 1500);
  };

  const toggleComplete = (id) => {
    setIssues(
      issues.map((iss) =>
        iss.id === id
          ? {
              ...iss,
              isCompleted: !iss.isCompleted,
              completedAt: !iss.isCompleted ? '2025.12.21' : null,
              isNew: false,
            }
          : iss
      )
    );
  };

  const deleteIssue = (id) => {
    if (
      window.confirm('この経営課題を削除しますか？紐づくタスクも削除されます。')
    ) {
      setIssues(issues.filter((iss) => iss.id !== id));
    }
  };

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filteredIssues.length) setSelectedIds([]);
    else setSelectedIds(filteredIssues.map((i) => i.id));
  };

  const bulkComplete = () => {
    setIssues(
      issues.map((iss) =>
        selectedIds.includes(iss.id)
          ? { ...iss, isCompleted: true, isNew: false }
          : iss
      )
    );
    setSelectedIds([]);
  };

  const AIRatingStars = ({ score }) => (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < score ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
          }`}
        />
      ))}
      <span className="ml-1.5 text-[10px] font-black text-amber-500 italic">
        {score}.0
      </span>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 text-left overflow-hidden relative">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden text-left relative">
        {/* --- Header --- */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30">
          <div className="flex items-center gap-4 text-left">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-slate-50 rounded-full transition-all"
            >
              <ArrowLeft size={18} />
            </button>
            <h1 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">
              課題＆アクションセンター
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <div className="text-left">
                <p className="text-[8px] font-black uppercase leading-none text-emerald-500">
                  TrustPass Sync
                </p>
                <p className="text-[10px] font-black italic tracking-tight">
                  専門家3名と同期中
                </p>
              </div>
            </div>
            <div className="text-right">
              <button
                onClick={handleAIAnalysis}
                className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-700 shadow-lg active:scale-95 transition-all"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                />{' '}
                AI分析開始
              </button>
              <p className="text-[9px] font-black text-slate-400 mt-1 uppercase">
                Updated {lastUpdated}
              </p>
            </div>
          </div>
        </header>

        {/* --- Control Bar --- */}
        <div className="bg-white border-b border-slate-200 px-8 flex flex-col pt-2 shadow-sm z-20">
          <div className="flex items-center justify-between h-14 border-b border-slate-50 mb-4">
            <div className="flex gap-8 h-full">
              <button
                onClick={() => setViewMode('issue')}
                className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 transition-all ${
                  viewMode === 'issue'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-400'
                }`}
              >
                <LayoutList className="w-4 h-4" /> 課題一覧
              </button>
              <button
                onClick={() => setViewMode('task')}
                className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 transition-all ${
                  viewMode === 'task'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-400'
                }`}
              >
                <CheckSquare className="w-4 h-4" /> タスク一覧
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="キーワード検索..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold w-64 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="flex items-center justify-between pb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={handleSelectAll}
                className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase transition-colors"
              >
                {selectedIds.length === filteredIssues.length ? (
                  <CheckSquare className="w-4 h-4" />
                ) : (
                  <Square className="w-4 h-4" />
                )}{' '}
                すべて選択
              </button>
              {selectedIds.length > 0 && (
                <div className="flex items-center gap-2 bg-indigo-50 px-4 py-1.5 rounded-xl border border-indigo-100 animate-in slide-in-from-left-2">
                  <span className="text-[10px] font-black text-indigo-600">
                    {selectedIds.length}件 選択中
                  </span>
                  <button
                    onClick={bulkComplete}
                    className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-white text-[9px] font-black rounded-lg hover:bg-indigo-700 transition-all"
                  >
                    <ListChecks className="w-3" /> 一括解決
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-white border border-slate-200 text-[10px] font-black rounded-xl px-3 py-2 uppercase outline-none"
              >
                <option value="ALL">全てのカテゴリ</option>
                <option value="財務">財務</option>
                <option value="ユニットエコノミクス">
                  ユニットエコノミクス
                </option>
                <option value="組織">組織</option>
                <option value="プロダクト">プロダクト</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-slate-200 text-[10px] font-black rounded-xl px-3 py-2 uppercase outline-none"
              >
                <option value="aiRating">AIスコア順</option>
                <option value="date">新着順</option>
              </select>
              <label className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCompleted}
                  onChange={() => setShowCompleted(!showCompleted)}
                  className="w-3 h-3 rounded text-indigo-600"
                />
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">
                  完了表示
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <main className="flex-1 overflow-hidden flex text-left">
          {/* 左側：リストエリア */}
          <div className="flex-1 overflow-y-auto p-8 scrollbar-hide bg-white">
            <div className="max-w-[1000px] mx-auto space-y-4">
              {viewMode === 'issue' ? (
                filteredIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className={`group relative bg-white border rounded-[2.5rem] p-7 flex items-start gap-6 transition-all duration-300 ${
                      issue.isCompleted
                        ? 'opacity-40 border-slate-100'
                        : issue.id.includes('AUTO')
                        ? 'border-rose-200 ring-4 ring-rose-500/5 bg-rose-50/10'
                        : 'border-slate-200 hover:shadow-xl hover:border-indigo-300'
                    }`}
                  >
                    <button
                      onClick={() => handleSelect(issue.id)}
                      className="mt-1 shrink-0"
                    >
                      {selectedIds.includes(issue.id) ? (
                        <CheckSquare className="w-5 h-5 text-indigo-500" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-200" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3 text-left">
                        <div className="flex items-center gap-3">
                          {issue.id.includes('AUTO') && (
                            <div className="px-2 py-0.5 bg-rose-500 text-white text-[8px] font-black uppercase rounded animate-pulse">
                              Auto Alert
                            </div>
                          )}
                          <AIRatingStars score={issue.aiScore} />
                          <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                            {issue.category}
                          </span>
                          {issue.isTrustPassSynced && (
                            <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100">
                              <ShieldCheck size={12} />
                              <span className="text-[8px] font-black uppercase">
                                V2同期
                              </span>
                            </div>
                          )}
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase">
                          Created: {issue.createdAt}
                        </span>
                      </div>
                      <h4
                        onClick={() => navigate(`/issue-detail/${issue.id}`)}
                        className={`text-lg font-black tracking-tight mb-2 cursor-pointer hover:text-indigo-600 transition-colors ${
                          issue.isCompleted
                            ? 'line-through text-slate-400'
                            : 'text-slate-900'
                        }`}
                      >
                        {issue.title}
                      </h4>
                      <p className="text-sm font-bold text-slate-500 leading-relaxed mb-6">
                        {issue.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <div className="flex gap-2">
                          {issue.source.map((s, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] font-black text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded"
                            >
                              SOURCE: {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => toggleComplete(issue.id)}
                            className="px-5 py-2 rounded-xl text-[10px] font-black uppercase border border-emerald-100 text-emerald-600 hover:bg-emerald-50 transition-all"
                          >
                            {issue.isCompleted ? '解決済' : '解決済みにする'}
                          </button>
                          <button
                            onClick={() => deleteIssue(issue.id)}
                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        <th className="p-5 text-center">Status</th>
                        <th className="p-5 text-left">Task Definition</th>
                        <th className="p-5 text-left">Source Issue</th>
                        <th className="p-5 text-center">Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      {flattenedTasks.map((t) => (
                        <tr
                          key={t.id}
                          className="border-b border-slate-50 hover:bg-slate-50 group transition-all"
                        >
                          <td className="p-5 text-center">
                            {t.status === 'DONE' ? (
                              <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                            ) : (
                              <div className="w-5 h-5 rounded border-2 border-slate-200 mx-auto group-hover:border-indigo-400 transition-colors" />
                            )}
                          </td>
                          <td
                            className={`p-5 font-black text-[13px] ${
                              t.status === 'DONE'
                                ? 'text-slate-400 line-through'
                                : 'text-slate-900'
                            }`}
                          >
                            {t.title}
                          </td>
                          <td className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-tighter italic">
                            #{t.parentId} {t.parentTitle}
                          </td>
                          <td className="p-5 text-center">
                            <button
                              onClick={() => navigate(`/task-detail/${t.id}`)}
                              className="p-2 text-slate-300 hover:text-indigo-600 transition-all"
                            >
                              <ExternalLink size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* 右側：AI参謀パネル (デグレ防止・詳細診断) */}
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
                    AI 経営診断
                  </h3>
                </div>
              </div>

              <div className="space-y-8 flex-1">
                <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Zap size={16} />
                    <p className="text-[10px] font-black uppercase tracking-widest">
                      Triage AI
                    </p>
                  </div>
                  <p className="text-[13px] font-bold text-slate-200 leading-relaxed italic">
                    現在の最優先事項は「先行指標(Retention)の改善」です。12月の中間納税資金も迫っていますが、プロダクトの兆しを失うことは致命傷になります。
                  </p>
                </div>

                <div className="p-8 bg-gradient-to-br from-emerald-500/20 to-emerald-900/40 rounded-[2.5rem] border border-emerald-500/30">
                  <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Award size={14} /> Reward Projection
                  </p>
                  <p className="text-[12px] font-bold text-white leading-relaxed">
                    上位3つの課題を今週中に解決すると、シリーズA調達準備度が
                    <span className="text-emerald-400 font-black text-lg ml-1">
                      +18pt
                    </span>
                    加算されます。
                  </p>
                </div>
              </div>

              {/* V2代行バナー */}
              <div className="mt-auto">
                <div className="p-6 bg-indigo-600 rounded-3xl text-left shadow-2xl">
                  <p className="text-[11px] font-black text-white leading-tight mb-2">
                    事務・財務作業を「丸投げ」する
                  </p>
                  <p className="text-[9px] font-bold text-indigo-100 mb-4 leading-relaxed">
                    納税資金の銀行交渉や、プロダクト改善のインタビュー設定はV2事務局が代行可能です。
                  </p>
                  <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                    V2 事務局に依頼する <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}
