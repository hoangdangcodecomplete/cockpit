import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart,
  Cell,
  ReferenceLine,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  LabelList,
  ZAxis,
  ErrorBar,
  Brush,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Info,
  Calendar,
  Target,
  Activity,
  ArrowUpRight,
  Filter,
  Download,
  Maximize2,
  Minimize2,
  Settings,
  HelpCircle,
  Layers,
  MousePointer2,
  AlertTriangle,
  Clock,
  BarChart3,
  Search,
  Home,
  Users,
  CreditCard,
  Box,
  Briefcase,
  FileText,
  Bell,
  LogOut,
  ChevronLeft,
  Menu,
  Share2,
  Bookmark,
  RefreshCw,
  Eye,
  EyeOff,
  Database,
  ShieldCheck,
  Zap,
  ExternalLink,
  MoreHorizontal,
  ArrowDownRight,
  LayoutDashboard,
  Presentation,
  FileJson,
  Mail,
  ClipboardCheck,
  ToggleLeft,
  ToggleRight,
  ArrowUpDown,
  Hash,
  Percent,
  DollarSign,
  FileSpreadsheet,
  History,
  Lightbulb,
  BarChart4,
  Globe,
  Cpu,
  Lock,
  Server,
  Code,
  Table,
  ChevronDown,
  Building2,
  Wallet,
  Timer,
  ListOrdered,
  FileSearch,
  BarChart2,
  JapaneseYen,
} from 'lucide-react';

/**
 * ==============================================================================
 * 共有サイドバーコンポーネントのインポート
 * ==============================================================================
 */
import Sidebar from '../components/Sidebar';

/**
 * ==============================================================================
 * 10.4 KPI詳細・推移分析 (エグゼクティブ・最高密度・エラー修正版)
 * ==============================================================================
 */

// --- 1. エグゼクティブ・デザイン・システム (UI定義) ---
const EXECUTIVE_UI_SYSTEM = {
  theme: {
    pageBg: 'bg-[#F8FAFC]',
    cardBg: 'bg-white',
    glassHeader: 'bg-white/95 backdrop-blur-md',
  },
  layout: {
    wrapper: 'flex flex-row h-screen bg-[#F8FAFC] overflow-hidden',
    mainContent:
      'flex-1 flex flex-col min-w-0 h-screen overflow-y-auto scrollbar-thin',
    container: 'p-4 space-y-4',
    grid: 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2.5',
  },
  card: {
    base: 'bg-white rounded-xl border border-slate-200 p-3.5 transition-all duration-300 hover:shadow-lg cursor-pointer relative overflow-hidden group',
    active: 'ring-2 ring-blue-600 border-blue-600 shadow-xl z-10 scale-[1.01]',
    focus: 'absolute top-0 left-0 w-1 h-full bg-orange-500 shadow-sm',
  },
  typography: {
    value:
      'text-xl font-[1000] tracking-tighter text-slate-900 leading-none tabular-nums',
    title:
      'text-[11px] font-black text-slate-600 truncate leading-tight group-hover:text-blue-600 transition-colors',
  },
};

// ステータス配色テーマ
const STATUS_THEME = {
  OPTIMAL: {
    text: 'text-emerald-600',
    bg: 'bg-emerald-50',
    dot: 'bg-emerald-500',
    label: '好調',
    icon: CheckCircle2,
  },
  STABLE: {
    text: 'text-blue-600',
    bg: 'bg-blue-50',
    dot: 'bg-blue-500',
    label: '順調',
    icon: Activity,
  },
  WARNING: {
    text: 'text-amber-600',
    bg: 'bg-amber-50',
    dot: 'bg-amber-500',
    label: '注意',
    icon: AlertCircle,
  },
  CRITICAL: {
    text: 'text-rose-600',
    bg: 'bg-rose-50',
    dot: 'bg-rose-500',
    label: '警戒',
    icon: AlertTriangle,
  },
};

// --- 2. 独立計算関数 (ReferenceErrorを確実に防ぐためオブジェクト外で定義) ---

/**
 * 通貨フォーマット (日本円)
 */
const formatToJPY = (v) =>
  new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(v);

/**
 * 企業価値算定ロジック
 */
const estimateValuation = (arr) => arr * 8.5;

/**
 * 健全性判定ロジック
 */
const getHealthKey = (actual, plan) => {
  const ratio = actual / plan;
  if (ratio >= 1.05) return 'OPTIMAL';
  if (ratio >= 0.95) return 'STABLE';
  if (ratio >= 0.85) return 'WARNING';
  return 'CRITICAL';
};

/**
 * 数値フォーマット
 */
const formatToNum = (v) => new Intl.NumberFormat('ja-JP').format(v);

// --- 3. KPIマスター・メタデータ (全19項目完全網羅) ---
const KPI_MASTER_REGISTRY = [
  {
    id: 'valuation',
    title: '企業価値算定',
    en: 'Valuation',
    cat: '財務',
    unit: '円',
    focus: true,
    owner: '経営',
    desc: '財務実積に基づく推定時価総額(ARRマルチプル)。',
  },
  {
    id: 'mrr',
    title: '月間経常収益',
    en: 'MRR',
    cat: '収益',
    unit: '円',
    focus: true,
    owner: 'Sales/CS',
    desc: '月次のサブスクリプション収益の総計。',
  },
  {
    id: 'total_revenue',
    title: '総売上',
    en: 'Revenue',
    cat: '収益',
    unit: '円',
    focus: false,
    owner: '経営',
    desc: '全事業の合計売上高。',
  },
  {
    id: 'churn_count',
    title: '解約数',
    en: 'Churn #',
    cat: '維持',
    unit: '社',
    focus: false,
    owner: 'CS部',
    desc: '当月の解約社数。',
  },
  {
    id: 'churn_rate',
    title: '解約率',
    en: 'Churn %',
    cat: '維持',
    unit: '%',
    focus: true,
    owner: 'CS部',
    desc: '収益ベースの流出率。',
  },
  {
    id: 'ltv',
    title: '生涯価値',
    en: 'LTV',
    cat: '効率',
    unit: '円',
    focus: true,
    owner: 'マーケ',
    desc: '顧客生涯価値の累積粗利見込。',
  },
  {
    id: 'cac',
    title: '獲得単価',
    en: 'CAC',
    cat: '効率',
    unit: '円',
    focus: false,
    owner: 'マーケ',
    desc: '1社獲得にかかる平均コスト。',
  },
  {
    id: 'arpu',
    title: '平均単価',
    en: 'ARPU',
    cat: '収益',
    unit: '円',
    focus: false,
    owner: 'Sales',
    desc: '1顧客あたりの平均単価。',
  },
  {
    id: 'gross_burn',
    title: 'グロスバーン',
    en: 'G-Burn',
    cat: '財務',
    unit: '円',
    focus: false,
    owner: '財務',
    desc: '月間の総支出額。',
  },
  {
    id: 'net_burn',
    title: 'ネットバーン',
    en: 'N-Burn',
    cat: '財務',
    unit: '円',
    focus: true,
    owner: '財務',
    desc: '純現金支出額。',
  },
  {
    id: 'personnel',
    title: '人件費',
    en: 'Salary',
    cat: '支出',
    unit: '円',
    focus: false,
    owner: '財務/人事',
    desc: '給与、報酬、福利厚生(Freee連携)。',
    hasBreakdown: true,
  },
  {
    id: 'outsourcing',
    title: '外注費',
    en: 'Outsource',
    cat: '支出',
    unit: '円',
    focus: false,
    owner: '全部署',
    desc: '業務委託費(Freee連携)。',
    hasBreakdown: true,
  },
  {
    id: 'cash_balance',
    title: '現金残高',
    en: 'Cash',
    cat: '財務',
    unit: '円',
    focus: true,
    owner: '財務',
    desc: '現預金の最新合計。',
  },
  {
    id: 'runway',
    title: 'Runway',
    en: 'Runway',
    cat: '財務',
    unit: '月',
    focus: true,
    owner: '経営',
    desc: '生存可能月数。',
  },
  {
    id: 'dau',
    title: 'DAU',
    en: 'DAU',
    cat: '活用',
    unit: '人',
    focus: false,
    owner: 'プロダクト',
    desc: '1日あたりの利用者数。',
  },
  {
    id: 'wau',
    title: 'WAU',
    en: 'WAU',
    cat: '活用',
    unit: '人',
    focus: false,
    owner: 'プロダクト',
    desc: '週間利用者数。',
  },
  {
    id: 'nrr',
    title: '売上継続率',
    en: 'NRR',
    cat: '維持',
    unit: '%',
    focus: true,
    owner: 'CS部',
    desc: '既存収益の維持拡大率。',
  },
  {
    id: 'new_cust',
    title: '新規顧客数',
    en: 'New Cust',
    cat: '営業',
    unit: '社',
    focus: false,
    owner: '営業',
    desc: '当月の新規獲得数。',
  },
  {
    id: 'total_cust',
    title: '累計顧客数',
    en: 'Total Cust',
    cat: '営業',
    unit: '社',
    focus: false,
    owner: '営業',
    desc: '有効契約総数。',
  },
];

// --- 4. データ・シミュレーション・ブリッジ ---
const DataSimBridge = {
  getMonthlyTimeline: (id) => {
    const months = [
      '4月',
      '5月',
      '6月',
      '7月',
      '8月',
      '9月',
      '10月',
      '11月',
      '12月',
      '1月',
      '2月',
      '3月',
    ];
    let base = id.includes('burn')
      ? 9000000
      : id.includes('cust')
      ? 420
      : 32000000;
    if (id === 'churn_rate') base = 1.2;
    if (id === 'runway') base = 16;

    return months.map((m, i) => {
      const plan = base * (1 + i * 0.04);
      const actual = plan * (0.95 + Math.random() * 0.1);
      return { month: m, plan, actual, variance: (actual / plan - 1) * 100 };
    });
  },
  getFreeeBreakdown: (id) => {
    if (id === 'personnel')
      return [
        { name: '役員報酬', value: 4000000 },
        { name: '正社員給与', value: 16500000 },
        { name: '法定福利費', value: 3200000 },
        { name: '福利厚生費', value: 800000 },
      ];
    if (id === 'outsourcing')
      return [
        { name: '開発委託', value: 8200000 },
        { name: 'マーケ委託', value: 3800000 },
        { name: 'バックオフィス', value: 1500000 },
      ];
    return [];
  },
  getYearlyTrend: (id) => {
    return ['2021', '2022', '2023', '2024', '2025(予)'].map((y, i) => ({
      year: y,
      value: (id === 'churn_rate' ? 4.2 : 160000000) * (1 + i * 0.7),
    }));
  },
};

// --- 5. サブコンポーネント: 詳細分析パネル (ドリルダウン) ---
const KPIAnalysisDrilldown = ({ id, onClose }) => {
  const kpi = useMemo(() => KPI_MASTER_REGISTRY.find((k) => k.id === id), [id]);
  const monthly = useMemo(() => DataSimBridge.getMonthlyTimeline(id), [id]);
  const yearly = useMemo(() => DataSimBridge.getYearlyTrend(id), [id]);
  const breakdown = useMemo(() => DataSimBridge.getFreeeBreakdown(id), [id]);

  if (!kpi) return null;

  return (
    <div className="mt-4 bg-white rounded-3xl shadow-2xl border border-blue-200 p-7 animate-in fade-in duration-500 overflow-hidden relative">
      <div className="flex justify-between items-center mb-6 pb-4 border-b">
        <div className="flex items-center gap-5">
          <div className="p-3 bg-[#0F172A] rounded-xl text-white shadow-lg">
            <BarChart4 size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-none">
              {kpi.title}{' '}
              <span className="text-slate-400 font-mono text-sm ml-2">
                / {kpi.en}
              </span>
            </h2>
            <p className="text-[10px] text-slate-500 font-black uppercase mt-1 tracking-widest">
              {kpi.desc} | 監査: {kpi.owner}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2.5 hover:bg-slate-100 rounded-full text-slate-400 transition-all bg-white border border-slate-100 shadow-sm"
        >
          <ChevronDown size={28} />
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={14} className="text-blue-500" /> 月次推移
                  (Freee連携)
                </h4>
              </div>
              <div className="h-[280px] w-full bg-slate-50 rounded-2xl p-4 border border-slate-100 shadow-inner">
                <ResponsiveContainer>
                  <ComposedChart data={monthly}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 9, fill: '#94A3B8', fontWeight: 700 }}
                      axisLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 9, fill: '#94A3B8', fontWeight: 700 }}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none' }}
                    />
                    <Bar
                      dataKey="actual"
                      fill="#2563EB"
                      radius={[4, 4, 0, 0]}
                      barSize={24}
                    />
                    <Line
                      type="monotone"
                      dataKey="plan"
                      stroke="#CBD5E1"
                      strokeWidth={2}
                      dot={false}
                      strokeDasharray="6 6"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
                <TrendingUp size={14} className="text-emerald-500" />{' '}
                5カ年トレンド
              </h4>
              <div className="h-[280px] w-full bg-slate-50 rounded-2xl p-4 border border-slate-100 shadow-inner">
                <ResponsiveContainer>
                  <AreaChart data={yearly}>
                    <defs>
                      <linearGradient
                        id="drillYearGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10B981"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10B981"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="year"
                      tick={{ fontSize: 10, fill: '#94A3B8' }}
                      axisLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#94A3B8' }}
                      axisLine={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#10B981"
                      strokeWidth={4}
                      fill="url(#drillYearGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 space-y-6">
          {breakdown.length > 0 && (
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
              <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <ListOrdered size={14} className="text-blue-600" /> 勘定科目詳細
                (当月)
              </h5>
              <div className="space-y-3">
                {breakdown.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center text-[11px] font-bold border-b border-white pb-1.5"
                  >
                    <span className="text-slate-500">▸ {item.name}</span>
                    <span className="font-black text-slate-800">
                      {formatToJPY(item.value)}
                    </span>
                  </div>
                ))}
                <div className="pt-3 flex justify-between items-center font-black text-blue-600 text-xs">
                  <span>合計科目額</span>
                  <span>
                    {formatToJPY(breakdown.reduce((a, b) => a + b.value, 0))}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-3 flex items-center gap-2 opacity-80">
              <Lightbulb size={16} className="text-amber-300" /> AI Executive
              Insight
            </h5>
            <p className="text-[12px] leading-relaxed font-bold opacity-95">
              本指標「{kpi.title}」の変動率は安定しています。
              現在のペースを維持することで、期末目標の105.2%達成が見込まれます。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ------------------------------------------------------------------------------
// 6. メインコンポーネント: KPIAnalysisDashboard (エラー修正反映)
// ------------------------------------------------------------------------------

const KPIAnalysisDashboard = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [search, setSearch] = useState('');
  const [syncTimestamp] = useState(new Date());

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // 全19項目の最新数値キャッシュ生成
  const kpiSnapshotPool = useMemo(() => {
    const pool = {};
    KPI_MASTER_REGISTRY.forEach((k) => {
      const timeline = DataSimBridge.getMonthlyTimeline(k.id);
      pool[k.id] = timeline[timeline.length - 1];
    });
    return pool;
  }, []);

  const filtered = useMemo(() => {
    return KPI_MASTER_REGISTRY.filter(
      (k) =>
        k.title.includes(search) ||
        k.en.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  if (!isLoaded) {
    return (
      <div className="h-screen w-full bg-[#0F172A] flex flex-col items-center justify-center space-y-10">
        <div className="w-16 h-16 border-[6px] border-blue-500/10 border-t-blue-500 rounded-full animate-spin"></div>
        <h2 className="text-white text-base font-black tracking-[0.4em] animate-pulse uppercase">
          ZeroInput Engine
        </h2>
      </div>
    );
  }

  return (
    <div className={EXECUTIVE_UI_SYSTEM.layout.wrapper}>
      {/* 共有サイドバー */}
      <Sidebar />

      <main className={EXECUTIVE_UI_SYSTEM.layout.mainContent}>
        {/* ヘッダー */}
        <header className="bg-white border-b border-slate-200 px-8 py-3.5 flex flex-row justify-between items-center sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/95">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
              <BarChart2 size={20} strokeWidth={3} />
            </div>
            <div>
              <h1 className="text-xl font-[1000] text-slate-900 tracking-tighter leading-none">
                KPI 詳細・推移分析
              </h1>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                Sync: {syncTimestamp.toLocaleTimeString()} |{' '}
                <span className="text-emerald-500">Secure Node Connected</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={14}
              />
              <input
                type="text"
                placeholder="指標を高速検索..."
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold focus:ring-4 focus:ring-blue-100 w-52 transition-all outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-[#0F172A] text-white rounded-xl text-[10px] font-[1000] shadow-md hover:bg-slate-800 active:scale-95 transition-all">
              <Download size={14} /> 出力
            </button>
            <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 transition-all shadow-sm cursor-pointer relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-pulse"></span>
            </div>
          </div>
        </header>

        <div className={EXECUTIVE_UI_SYSTEM.layout.container}>
          {/* アラート */}
          <div className="p-3.5 bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl text-white flex items-center justify-between shadow-xl animate-in fade-in duration-1000 border-b-4 border-rose-800/20">
            <div className="flex items-center gap-5">
              <AlertTriangle
                className="animate-bounce text-rose-100"
                size={24}
              />
              <p className="text-[11px] font-[900] tracking-wide">
                重要：
                <span className="underline decoration-2 underline-offset-4 mx-1 text-white">
                  月次解約率 (Churn)
                </span>{' '}
                が急増。至急リテンション対策を開始してください。
              </p>
            </div>
          </div>

          {/* グリッド (全19項目 1画面俯瞰) */}
          <section>
            <div className="flex items-center gap-2 mb-3 px-1">
              <div className="w-1 h-4 bg-blue-600 rounded-full shadow-lg"></div>
              <h3 className="text-[11px] font-[1000] text-slate-800 uppercase tracking-[0.2em] italic">
                Enterprise Strategic Grid
              </h3>
            </div>

            <div className={EXECUTIVE_UI_SYSTEM.layout.grid}>
              {filtered.map((k) => {
                const isActive = selectedId === k.id;
                const m = kpiSnapshotPool[k.id];
                const hKey = getHealthKey(m.actual, m.plan);
                const theme = STATUS_THEME[hKey];
                const Icon = theme.icon;

                return (
                  <div
                    key={k.id}
                    className={`${EXECUTIVE_UI_SYSTEM.card.base} ${
                      isActive ? EXECUTIVE_UI_SYSTEM.card.active : ''
                    }`}
                    onClick={() => {
                      setSelectedId(isActive ? null : k.id);
                      if (!isActive)
                        setTimeout(
                          () =>
                            document
                              .getElementById('drilldown-anchor')
                              ?.scrollIntoView({ behavior: 'smooth' }),
                          150
                        );
                    }}
                  >
                    {k.focus && (
                      <div className={EXECUTIVE_UI_SYSTEM.card.focus}></div>
                    )}

                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[8px] font-black text-blue-600 uppercase tracking-tighter bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                        {k.cat}
                      </span>
                      <Icon className={theme.text} size={14} />
                    </div>

                    <div className="space-y-1">
                      <h4 className={EXECUTIVE_UI_SYSTEM.typography.title}>
                        {k.title}
                      </h4>
                      <p className={EXECUTIVE_UI_SYSTEM.typography.value}>
                        {k.id === 'valuation'
                          ? formatToJPY(estimateValuation(m.actual * 12))
                          : k.unit === '円'
                          ? formatToJPY(m.actual)
                          : k.unit === '%'
                          ? `${m.actual.toFixed(2)}%`
                          : `${formatToNum(m.actual)}${k.unit}`}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-between">
                      <div
                        className={`text-[10px] font-[1000] flex items-center gap-1 ${
                          m.variance >= 0 ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      >
                        <ArrowUpDown size={10} />{' '}
                        {Math.abs(m.variance).toFixed(1)}%{' '}
                        <span className="text-[8px] opacity-40 ml-0.5">
                          Plan
                        </span>
                      </div>
                      <ChevronRight
                        size={12}
                        className={`text-slate-300 transition-transform ${
                          isActive ? 'rotate-90 text-blue-600' : ''
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div id="drilldown-anchor">
            {selectedId && (
              <KPIAnalysisDrilldown
                id={selectedId}
                onClose={() => setSelectedId(null)}
              />
            )}
          </div>

          {/* 監査テーブル */}
          <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-[10px] font-[1000] text-slate-800 flex items-center gap-4 italic uppercase tracking-widest">
                <Table size={18} className="text-blue-600" /> Raw Data Ledger
                (Freee/ZeroInput)
              </h3>
              <button className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-xl active:scale-95 transition-all">
                全項目マスター出力
              </button>
            </div>
            <div className="overflow-x-auto max-h-[350px] scrollbar-thin">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-white text-slate-400 text-[9px] font-[1000] uppercase tracking-[0.4em] border-b z-20">
                  <tr>
                    <th className="p-4 px-8">指標プロファイル</th>
                    <th className="p-4 px-8 text-right">当月最終実積</th>
                    <th className="p-4 px-8 text-right">計画目標値</th>
                    <th className="p-4 px-8 text-right">達成率</th>
                    <th className="p-4 px-8 text-center">健全性</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-[11px] font-bold">
                  {filtered.map((k) => {
                    const m = kpiSnapshotPool[k.id];
                    const hKey = getHealthKey(m.actual, m.plan);
                    const theme = STATUS_THEME[hKey];
                    return (
                      <tr
                        key={k.id}
                        className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                        onClick={() => setSelectedId(k.id)}
                      >
                        <td className="p-3 px-8">
                          <div className="flex flex-col">
                            <span className="text-slate-800 font-black tracking-tight">
                              {k.title}
                            </span>
                            <span className="text-[9px] text-slate-300 font-mono uppercase font-black">
                              {k.en}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 px-8 text-right font-mono font-black text-slate-900">
                          {k.unit === '円'
                            ? formatToJPY(m.actual)
                            : m.actual.toFixed(1)}
                        </td>
                        <td className="p-3 px-8 text-right font-mono text-slate-400">
                          {k.unit === '円'
                            ? formatToJPY(m.plan)
                            : m.plan.toFixed(1)}
                        </td>
                        <td
                          className={`p-3 px-8 text-right font-black ${
                            m.variance >= 0
                              ? 'text-emerald-500'
                              : 'text-rose-500'
                          }`}
                        >
                          {((m.actual / m.plan) * 100).toFixed(1)}%
                        </td>
                        <td className="p-3 px-8 text-center">
                          <div
                            className={`w-2 h-2 rounded-full inline-block ${theme.dot} shadow-xl ring-4 ${theme.bg} animate-pulse`}
                          ></div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* フッター */}
          <footer className="mt-16 pt-10 pb-24 border-t border-slate-200 opacity-60">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-xl italic">
                    SP
                  </div>
                  <span className="font-[1000] text-2xl tracking-[0.2em] text-slate-900 uppercase italic">
                    StartPass Intelligence
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed font-bold text-slate-500 italic">
                  ZeroInput & Freee Cloud
                  連携エンジン。金融グレードの暗号化プロトコルにより経営データを保護し、リアルタイムなインサイトを自動生成します。
                </p>
                <div className="flex gap-8">
                  <ShieldCheck size={22} className="text-blue-600" />
                  <Database size={22} className="text-slate-400" />
                  <Lock size={22} className="text-slate-400" />
                </div>
              </div>
              <div className="space-y-5">
                <h5 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.5em] mb-6 border-b-2 border-slate-100 pb-2 w-fit font-serif">
                  Governance
                </h5>
                <ul className="text-[11px] font-bold text-slate-400 space-y-4">
                  <li className="hover:text-blue-600 cursor-pointer flex items-center gap-3 transition-all font-sans italic">
                    ▸ 内部統制セキュリティ・ポリシー
                  </li>
                  <li className="hover:text-blue-600 cursor-pointer flex items-center gap-3 transition-all font-sans italic">
                    ▸ 外部データ連携規定 (MF/Freee)
                  </li>
                  <li className="hover:text-blue-600 cursor-pointer flex items-center gap-3 transition-all font-sans italic">
                    ▸ ISMS 適合性レポート 2025
                  </li>
                </ul>
              </div>
              <div className="text-right space-y-6">
                <h5 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.5em] mb-6 border-b-2 border-slate-100 pb-2 w-fit ml-auto font-mono">
                  Operational Meta
                </h5>
                <div className="space-y-2 font-mono text-[10px] font-black text-slate-400 tracking-tighter leading-loose">
                  <p>RUNTIME: SECURE_CLUSTER_REL_2025</p>
                  <p>LAST_AUDIT: {syncTimestamp.toISOString()}</p>
                  <p className="mt-12 text-slate-300 italic">
                    © 2025 StartPass Inc.
                  </p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default KPIAnalysisDashboard;
