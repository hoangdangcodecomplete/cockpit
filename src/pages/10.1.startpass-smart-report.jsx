import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom'; // 修正: createPortalをインポート
// note: 印刷機能はブラウザ標準のwindow.print()を使用し、CSSで制御します。
// import { useReactToPrint } from 'react-to-print';
import Sidebar from '../components/Sidebar';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import toast from 'react-hot-toast';
import {
  // Navigation & UI Elements (ナビゲーション・UI要素)
  ArrowLeft,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Share2,
  Download,
  Printer,
  Edit3,
  Check,
  X,
  Bell,
  Send,
  // Status Indicators & Weather Icons (ステータス・天気)
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  // Content Categories (コンテンツカテゴリ)
  FileText,
  MessageSquare,
  Users,
  Briefcase, // Used as alternative for BriefcaseBusiness to avoid ReferenceError
  Zap,
  GraduationCap,
  Building2,
  Sparkles,
  Bot,
  BrainCircuit,
  Lightbulb,
  ArrowRight,
  Coffee,
  Clock,
  Target,
  ShieldAlert,
  Wallet,
  Landmark,
  FileSpreadsheet,
  Megaphone,
  Trophy,
  Rocket,
  Flag,
  Handshake,
  Database,
  Layers,
  Smartphone,
  Globe,
  CalendarCheck,
  ListChecks,
  History,
  FileBarChart,
  AlertOctagon,
  Code2, // Added for R&D Milestone
  Scale, // Added for Finance Milestone
  Info, // Added for Info
} from 'lucide-react';

/**
 * ============================================================================
 * STARTPASS SMART REPORT HUB - DATA DEFINITIONS & MOCKS
 * ============================================================================
 * [Overview]
 * 各期間（Daily, Weekly, Monthly）ごとの表示データ定義です。
 * ユーザー要望に基づき、項目名を日本語化し、セクションを追加しています。
 * * [Update Log]
 * - Renamed sections to Japanese as requested.
 * - Added new sections: "未解決課題への着手状況", "社内で今週あった全会議のサマリ".
 * - Verified Icon imports to prevent ReferenceError.
 * - [New] Enhanced Monthly Milestone section with detailed tracking (Plan vs Actual, Status, Reason).
 * - [New] Categorized milestones into R&D, Business, Organization, and Finance.
 */

// ----------------------------------------------------------------------------
// 1. DATA_DAILY: 日次レポート (Daily Report Data)
// ----------------------------------------------------------------------------
const DATA_DAILY = {
  mode: '戦術確認 (Daily)',
  weather: 'sunny',
  dateLabel: '2026.01.24 (Wed)',
  reportTitle: 'StartPass 日次レポート',

  // データソースの明示（信頼性の担保）
  dataSource: ['Fricio (AI議事録)', 'Stripe', 'freee', 'Upsider', 'Salesforce'],

  // 経営サマリ (Executive Summary)
  summaryTitle: '経営サマリ',
  summary:
    '【今日のアラートと昨日の結果】\n昨日のリード獲得数は目標比120%と好調でした。本日は14:00からのエンタープライズ定例が最重要です。サーバー負荷が一時的に上昇しているため、緊急アラートとしてCTOに確認を推奨します。',

  // Daily KPI速報
  kpisTitle: 'Daily KPI速報',
  kpis: [
    {
      title: '昨日の売上',
      value: '¥420,000',
      unit: '',
      diff: '+105% (vs 目標)',
      trend: 'up',
      color: '#3B82F6', // Blue
      source: 'Stripe',
      data: [
        { label: '09:00', value: 50 },
        { label: '12:00', value: 150 },
        { label: '15:00', value: 280 },
        { label: '18:00', value: 350 },
        { label: '21:00', value: 420 },
      ],
    },
    {
      title: '昨日のリード数',
      value: '12',
      unit: '件',
      diff: '+2件 (vs 昨日)',
      trend: 'up',
      color: '#10B981', // Emerald
      source: 'Salesforce',
      data: [
        { label: '9am', value: 2 },
        { label: '11am', value: 5 },
        { label: '1pm', value: 8 },
        { label: '3pm', value: 10 },
        { label: '5pm', value: 12 },
      ],
    },
    {
      title: '昨日の商談数',
      value: '5',
      unit: '件',
      diff: '目標達成',
      trend: 'up',
      color: '#8B5CF6', // Violet
      source: 'Fricio',
      data: [
        { label: 'AM', value: 2 },
        { label: 'PM', value: 3 },
      ],
    },
  ],

  // 今日の重要会議サマリ
  meetingsTitle: '今日の重要会議サマリ',
  meetings: [
    {
      id: 1,
      time: '10:00',
      title: '朝会 (Daily Standup)',
      summary: '本日のデプロイ計画の承認フロー確認。',
      tags: ['Ops'],
      source: 'Fricio',
    },
    {
      id: 2,
      time: '14:00',
      title: 'エンタープライズ定例',
      summary: '重要: 先方役員参加。契約締結に向けた最終調整。',
      tags: ['Sales', 'Critical'],
      source: 'Salesforce',
    },
  ],

  // 本日の課題＆ToDo
  todoTitle: '本日の課題 & ToDo',
  todos: [
    {
      id: 1,
      content: '採用候補者S.T氏へのオファー面談設定',
      owner: 'HR',
      status: 'wip',
    },
    {
      id: 2,
      content: 'サーバー負荷アラートの一次調査報告',
      owner: 'Dev',
      status: 'urgent',
    },
  ],

  // 緊急アラート
  alertsTitle: '緊急アラート',
  alerts: [
    {
      id: 1,
      content:
        'サーバー応答速度の低下検知 (Latency > 2s)。早急な対応が必要です。',
      level: 'high',
    },
    {
      id: 2,
      content:
        '重要顧客A社の解約懸念あり (NPS低下)。CSチームによるフォロー推奨。',
      level: 'high',
    },
  ],

  // 本日のMVP
  mvp: {
    name: 'Suzuki Ken',
    role: 'Sales Mgr',
    reason:
      'エンタープライズB社からの内諾を獲得。粘り強い交渉が実を結びました。',
    avatar: 'SK',
    department: 'Sales Div',
  },

  outputLabel: 'Dailyレポート送信',
  outputIcon: Send,
};

// ----------------------------------------------------------------------------
// 2. DATA_WEEKLY: StartPass週次レポート (Weekly Report Data)
// ----------------------------------------------------------------------------
const DATA_WEEKLY = {
  mode: 'PDCAサイクル (Weekly)',
  weather: 'cloudy',
  dateLabel: '2026.01.21 - 01.27',
  reportTitle: 'StartPass週次レポート',

  // Section 1: 経営サマリ (Executive Summary)
  summaryTitle: '経営サマリ',
  summary:
    '【ハイライト】\n今週のMRRは目標比98%で推移。特筆すべきは、エンタープライズA社の受注確度が「A」に引き上がった点です（Good）。一方で、PMM採用の遅れが深刻化しており（Bad）、来週のフォーカスエリアとなります。',

  // Section 2: 今週のハイライト (Highlights)
  highlightsTitle: '今週のハイライト',
  highlightsList: [
    'エンタープライズA社との契約合意（MRR +¥500k見込み）',
    '新機能「AIレコメンド」のβ版リリース完了',
    '採用スカウト返信率が5%向上（文面改善の効果）',
  ],

  // Section 3: 事業の進捗 (目標達成状況等)
  kpisTitle: '事業の進捗 & KPI推移',
  kpis: [
    {
      title: '週間MRR予実',
      value: '¥450k',
      unit: 'New',
      diff: '98% (vs 計画)',
      trend: 'up',
      color: '#8B5CF6', // Violet
      data: [
        { label: 'Mon', value: 50 },
        { label: 'Tue', value: 120 },
        { label: 'Wed', value: 200 },
        { label: 'Thu', value: 310 },
        { label: 'Fri', value: 380 },
        { label: 'Sat', value: 420 },
        { label: 'Sun', value: 450 },
      ],
    },
    {
      title: '週間リード予実',
      value: '45',
      unit: '件',
      diff: '85% (未達)',
      trend: 'down',
      color: '#F59E0B', // Amber
      data: [
        { label: 'Mon', value: 8 },
        { label: 'Tue', value: 15 },
        { label: 'Wed', value: 22 },
        { label: 'Thu', value: 28 },
        { label: 'Fri', value: 35 },
        { label: 'Sat', value: 40 },
        { label: 'Sun', value: 45 },
      ],
    },
    {
      title: '商談化率',
      value: '18',
      unit: '%',
      diff: '+2pt (改善)',
      trend: 'up',
      color: '#3B82F6', // Blue
      data: [
        { label: 'W1', value: 12 },
        { label: 'W2', value: 14 },
        { label: 'W3', value: 16 },
        { label: 'W4', value: 18 },
      ],
    },
  ],

  // Section 4: 今週の重要事項（アラート）
  alertsTitle: '重要事項（アラート）',
  alerts: [
    {
      id: 1,
      content: 'AWSコストが前月比140%で推移中。早期の対策が必要です。',
      level: 'high',
    },
    {
      id: 2,
      content: 'PMM採用の母集団形成が計画の50%で停滞しています。',
      level: 'medium',
    },
  ],

  // Section 5: 社内で今週あった全会議のサマリー (New Section as requested)
  meetingsTitle: '社内で今週あった全会議のサマリ',
  meetings: [
    {
      id: 1,
      time: 'Mon',
      title: '経営会議 (Board MTG)',
      summary:
        'Good: シリーズA調達スケジュールを2週間前倒しで合意。リードVC選定を急ぐ。',
      tags: ['Decision'],
    },
    {
      id: 2,
      time: 'Wed',
      title: 'プロダクト定例',
      summary: 'Bad: 新機能リリースを来週火曜に延期決定（バグ残存のため）。',
      tags: ['Risk'],
    },
    {
      id: 3,
      time: 'Fri',
      title: 'CS定例',
      summary: 'Info: 解約率が0.8%まで低下。オンボーディング改善の効果あり。',
      tags: ['Progress'],
    },
  ],

  // Section 6: 今週の課題 (Status) & 未解決課題
  // Two separate lists for better organization
  outstandingIssuesTitle: '未解決課題への着手状況',
  outstandingIssues: [
    {
      id: 1,
      title: 'PMM採用の母集団不足',
      status: 'blocked',
      owner: 'Tanaka (HR)',
      progress: 'スカウト媒体を2つ追加選定中。来週契約予定。',
      due: '期限切れ',
    },
    {
      id: 2,
      title: 'ISチームのトークスクリプト改定',
      status: 'wip',
      owner: 'Sato (IS)',
      progress: 'ドラフト作成完了。現在ロープレ実施中。',
      due: '明日',
    },
  ],

  newTasksTitle: '新規タスク',
  newTasks: [
    {
      id: 1,
      title: 'AWSコスト急増の要因特定',
      status: 'critical',
      owner: 'Yamada (CTO)',
      due: '今週中',
      state: '新規',
    },
    {
      id: 2,
      title: '来月の展示会出展準備',
      status: 'wip',
      owner: 'Marketing',
      due: '来週',
      state: '新規',
    },
  ],

  // Section 7: StartPass推奨アクション
  // Specific categories as requested
  startpassTitle: 'StartPass推奨アクション',
  startpassInfo: [
    {
      category: '現在の課題に対する解決人材',
      title: '即戦力マーケターの提案',
      content:
        'PMM採用の遅れに対し、即戦力となるCXOパス人材（業務委託・スペシャリスト）をピックアップしました。',
      action: '候補者リストを見る',
      icon: Users,
    },
    {
      category: '使えそうな特典、新規追加特典',
      title: 'AWSコスト削減特典',
      content:
        'AWSコスト増への対策として、新規追加された「AWS Activate ($5,000)」特典が利用可能です。',
      action: '特典を申請',
      icon: Zap,
    },
    {
      category: 'おすすめイベント',
      title: '資金調達セミナー',
      content:
        '来週開催の「シリーズA資金調達の裏側」セミナーは、現在のフェーズに最適です。',
      action: '参加登録',
      icon: GraduationCap,
    },
    {
      category: 'おすすめセミナー', // New Requested Item
      title: '組織マネジメント勉強会',
      content:
        '急拡大する組織の「30人の壁」を超えるためのマネジメントセミナー。',
      action: '詳細確認',
      icon: Briefcase, // Safe Icon from import (not BriefcaseBusiness)
    },
    {
      category: 'おすすめ面談相手',
      title: 'CVCとのマッチング',
      content:
        '御社の領域に関心を持つ「〇〇CVC」が新たにパートナー参加しました。面談可能です。',
      action: '紹介依頼',
      icon: Handshake,
    },
    {
      category: 'StartPassが御社に貢献できそうなこと',
      title: 'KPI設計レビュー',
      content:
        '予実管理の精度向上のため、コンシェルジュによるKPI設計レビューを実施しませんか？',
      action: '相談する',
      icon: Sparkles,
    },
  ],

  outputLabel: 'Weeklyレポート送信',
  outputIcon: FileText,
};

// ----------------------------------------------------------------------------
// 3. DATA_MONTHLY: 月次レポート (Monthly Report Data)
// ----------------------------------------------------------------------------
/**
 * Monthly Report Data - Expanded Version
 * 投資家向け報告（Accountability）を意識し、マイルストンを詳細化。
 * カテゴリ別に予実、ステータス、差異理由を網羅しています。
 */
const DATA_MONTHLY = {
  mode: '戦略・報告 (Monthly)',
  weather: 'rainy',
  dateLabel: '2026.01 (1月度)',
  reportTitle: 'StartPass 月次戦略レポート',

  // Section 1: マイルストン (Milestones - Enhanced)
  summaryTitle: '今月のハイライト',
  summary:
    '【サマリ】\n1月の着地見込は売上95%、コスト110%となる予測です。特にBurn Rateの上昇が顕著で、Runwayが14ヶ月に短縮しました。主要KPI分析では、解約率は改善傾向ですがCACが悪化しています。マイルストンについては、プロダクト開発は順調ですが、採用計画に一部遅延が見られます。',

  // 詳細マイルストンデータ (新規構造)
  milestoneTitle: 'マイルストン進捗報告',
  milestones: [
    {
      category: '① プロダクト・開発 (R&D)',
      icon: Code2,
      color: 'text-blue-600',
      description: '事業の根幹となるプロダクトの進捗です。',
      items: [
        {
          item: '新機能「AIレコメンド」β版リリース',
          plan: '2026/01/20',
          actual: '2026/01/22 (完了)',
          status: 'done',
          reason:
            '最終QAにて軽微なバグ修正のため2日遅延したが、無事リリース完了。',
        },
        {
          item: 'モバイルアプリ版 プロトタイプ完成',
          plan: '2026/02/15',
          actual: 'On Track',
          status: 'on_track',
          reason: '主要画面のUI実装完了。API連携に着手。',
        },
        {
          item: 'サービス稼働率99.9%の安定化',
          plan: '2026/01',
          actual: '99.85% (未達)',
          status: 'delayed',
          reason:
            '1/15にDB負荷増大による一時的なレスポンス低下が発生。インデックス最適化を実施中。',
        },
        {
          item: '特許出願 (推薦アルゴリズム)',
          plan: '2026/03',
          actual: '準備中',
          status: 'on_track',
          reason: '弁理士との打ち合わせ完了。明細書作成フェーズ。',
        },
      ],
    },
    {
      category: '② 事業数値・トラクション (Business)',
      icon: Target,
      color: 'text-emerald-600',
      description: '売上や顧客基盤の拡大を示す具体的指標です。',
      items: [
        {
          item: 'MRR 1,200万円 到達',
          plan: '2026/01',
          actual: '1,240万円 (達成)',
          status: 'done',
          reason:
            'エンタープライズB社の早期契約締結により、目標を上回って着地。',
        },
        {
          item: '登録ユーザー数 10,000人突破',
          plan: '2026/01',
          actual: '9,850人 (微減)',
          status: 'delayed',
          reason:
            '年末年始の広告CPA高騰により出稿を抑制したため。2月以降にキャッチアップ予定。',
        },
        {
          item: '大手企業A社との提携発表',
          plan: '2026/03',
          actual: '準備中',
          status: 'on_track',
          reason: 'プレスリリース原稿の確認中。',
        },
        {
          item: 'CPA (顧客獲得単価) ¥5,000以内',
          plan: '2026/01',
          actual: '¥6,200 (未達)',
          status: 'delayed',
          reason:
            '競合の入札強化によるクリック単価上昇。クリエイティブ改善で対応中。',
        },
      ],
    },
    {
      category: '③ 組織・人事 (Organization)',
      icon: Users,
      color: 'text-purple-600',
      description: '事業計画を実行するための体制構築です。',
      items: [
        {
          item: 'PMM (プロダクトマーケ) 採用決定',
          plan: '2026/01',
          actual: '未定 (遅延)',
          status: 'critical',
          reason:
            'オファー辞退が発生。要件定義を見直し、StartPass人材紹介で再選定中。',
        },
        {
          item: '新評価制度の運用開始',
          plan: '2026/04',
          actual: '準備中',
          status: 'on_track',
          reason: 'コンサルタントとの設計フェーズ完了。社内説明会を準備中。',
        },
        {
          item: 'エンジニア採用目標(2名)達成',
          plan: '2026/01',
          actual: '達成',
          status: 'done',
          reason: 'ダイレクトリクルーティング経由で2名内定承諾。',
        },
        {
          item: '本社オフィス増床契約',
          plan: '2026/03',
          actual: '物件選定中',
          status: 'on_track',
          reason: '候補物件3件に絞り込み。内見実施済み。',
        },
      ],
    },
    {
      category: '④ 財務・コーポレート (Finance & Corp)',
      icon: Scale,
      color: 'text-amber-600',
      description: '会社の存続とガバナンスに関わる項目です。',
      items: [
        {
          item: 'シリーズA 監査法人ショートレビュー',
          plan: '2026/02',
          actual: '日程確定',
          status: 'on_track',
          reason: '監査法人A社と契約締結済み。2月中旬より実施予定。',
        },
        {
          item: 'ストックオプション(SO)発行決議',
          plan: '2026/01',
          actual: '完了',
          status: 'done',
          reason: '臨時株主総会にて承認・登記完了。',
        },
        {
          item: '資金繰り: ランウェイ延長施策',
          plan: '2026/01',
          actual: '実行中',
          status: 'on_track',
          reason: 'AWSコスト削減施策の適用開始。不要SaaSの解約実施。',
        },
        {
          item: 'シリーズB 資金調達準備開始',
          plan: '2026/04',
          actual: '未着手',
          status: 'not_started',
          reason: 'シリーズA後の事業進捗を見極めてから開始予定。',
        },
      ],
    },
  ],

  // Section 2: 事業KPI & 財務KPI
  kpisTitle: '事業KPI & 財務KPI',
  kpis: [
    {
      title: '月次売上 (MRR)',
      value: '¥12.4M',
      unit: 'MRR',
      diff: '+8.5% (MoM)',
      trend: 'up',
      color: '#10B981', // Emerald
      data: [
        { label: 'W1', value: 3.0 },
        { label: 'W2', value: 6.2 },
        { label: 'W3', value: 9.1 },
        { label: 'W4', value: 12.4 },
      ],
    },
    {
      title: 'Cash Runway',
      value: '14.2',
      unit: 'Months',
      diff: '-1.5 (Bad)',
      trend: 'down',
      color: '#EF4444', // Red
      data: [
        { label: 'Oct', value: 18 },
        { label: 'Nov', value: 17 },
        { label: 'Dec', value: 15.7 },
        { label: 'Jan', value: 14.2 },
      ],
    },
    {
      title: 'Net Burn Rate',
      value: '¥9.0M',
      unit: '/ Month',
      diff: '+¥1.2M (Cost Up)',
      trend: 'down',
      color: '#F97316', // Orange
      data: [
        { label: 'Oct', value: 7.5 },
        { label: 'Nov', value: 8.0 },
        { label: 'Dec', value: 8.5 },
        { label: 'Jan', value: 9.0 },
      ],
    },
    {
      title: 'LTV / CAC',
      value: '3.2x',
      unit: 'Times',
      diff: '-0.2x',
      trend: 'down',
      color: '#3B82F6', // Blue
      data: [
        { label: 'Oct', value: 3.5 },
        { label: 'Nov', value: 3.4 },
        { label: 'Dec', value: 3.3 },
        { label: 'Jan', value: 3.2 },
      ],
    },
  ],

  // Section 3: ハイライト（各部門）
  highlightsTitle: '部門別ハイライト',
  highlights: [
    {
      section: 'コーポレート',
      content: 'Q1予算案承認。新株予約権の発行登記完了。',
      status: 'good',
    },
    {
      section: 'セールス',
      content:
        'エンタープライズB社との契約締結（MRR +¥500k）。リード獲得単価(CPA)が高騰中。',
      status: 'neutral',
    },
    {
      section: '開発',
      content:
        '新機能「AIレコメンド」のベータ版リリース完了。初期ユーザーの反応は良好。',
      status: 'good',
    },
    {
      section: '人事',
      content: 'エンジニア2名の採用内定。PMM採用は引き続き難航中。',
      status: 'bad',
    },
  ],

  // Section 4: 重要事項報告 & 株主相談事項
  issuesTitle: '重要事項報告 & 株主相談事項',
  issues: [
    {
      id: 1,
      title: '【決議】次回ラウンドのリードVC選定について',
      status: 'critical',
      owner: 'CEO',
      due: '2/15',
      state: '株主相談事項',
    },
    {
      id: 2,
      title: '【報告】予実乖離の要因分析と対策',
      status: 'progress',
      owner: 'CFO',
      due: '報告済',
      state: '重要事項報告',
    },
    {
      id: 3,
      title: '【相談】シリーズBに向けた組織図の変更案',
      status: 'blocked',
      owner: 'COO',
      due: '相談中',
      state: '株主相談事項',
    },
  ],

  // Section 5: アペンディクス
  appendix: ['BS詳細表', 'PL詳細表', '人員計画表', '競合調査レポート'],

  outputLabel: 'IR資料・社内報を生成',
  outputIcon: FileSpreadsheet,
};

// ----------------------------------------------------------------------------
// Sidekick Recommendations (Context Aware)
// ----------------------------------------------------------------------------
const RECOMMENDATIONS = [
  {
    id: 'rec_talent',
    type: 'talent',
    triggerPeriod: ['weekly', 'monthly'],
    title: '現在の課題に対する解決人材',
    description:
      '現在の課題「PMM採用の遅れ」に対し、即戦力となるCXOパス人材（業務委託）をピックアップしました。',
    matchScore: 94,
    items: [{ name: 'K.S.', role: 'Ex-SmartHR PMM', price: '¥50k/月~' }],
  },
  {
    id: 'rec_benefit',
    type: 'benefit',
    triggerPeriod: ['daily', 'weekly', 'monthly'],
    title: '使えそうな特典、新規追加特典',
    description:
      '今月AWSコストが上昇しています。StartPass新規追加特典で、$5,000分のクレジット申請が可能です。',
    savings: '$5,000',
    provider: 'AWS Activate',
  },
  {
    id: 'rec_vc',
    type: 'finance',
    triggerPeriod: ['monthly'],
    title: 'おすすめ面談相手',
    description:
      '御社の領域に関心を持つCVC（〇〇社）がパートナーに新規追加されました。面談リクエストを送りますか？',
    items: [{ name: '〇〇CVC', role: 'Strategic Investor' }],
  },
  {
    id: 'rec_event',
    type: 'event',
    triggerPeriod: ['weekly', 'monthly'],
    title: 'おすすめイベント',
    description:
      '現在のフェーズ（シリーズA準備）に必要な「資本政策セミナー」が来週開催されます。',
    date: '2/10 19:00~',
  },
  {
    id: 'rec_concierge',
    type: 'concierge',
    triggerPeriod: ['daily', 'weekly', 'monthly'],
    title: 'StartPassコンシェルジュ',
    description:
      'AI提案で解決しない課題は、コンシェルジュへ直接ご相談ください。御社への貢献プランを提案します。',
  },
];

// ============================================================================
// MAIN COMPONENT: SmartReportHubPage
// ============================================================================

export default function SmartReportHubPage() {
  const navigate = useNavigate();

  // -- State Management --
  const [period, setPeriod] = useState('weekly'); // 'daily' | 'weekly' | 'monthly'
  const [isEditing, setIsEditing] = useState(false);
  const [reportStatus, setReportStatus] = useState('draft');
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // -- Memoized Data Selection --
  // periodの変更に応じて表示データを即座に切り替える
  // データ構造が変更された際に安全に切り替わるよう依存配列を設定
  const currentData = useMemo(() => {
    switch (period) {
      case 'daily':
        return DATA_DAILY;
      case 'monthly':
        return DATA_MONTHLY;
      case 'weekly':
      default:
        return DATA_WEEKLY;
    }
  }, [period]);

  // 初期サマリテキスト
  const [summaryText, setSummaryText] = useState(currentData.summary);

  // -- Effects --
  // 期間変更時のローディング演出と状態リセット
  useEffect(() => {
    setIsLoading(true);
    // 擬似的なデータフェッチ遅延
    const timer = setTimeout(() => {
      setIsLoading(false);
      setSummaryText(currentData.summary);

      // Toast通知 (ユーザーフィードバック)
      toast.success(
        `${
          period === 'daily' ? '日次' : period === 'weekly' ? '週次' : '月次'
        }レポートを読み込みました`,
        {
          icon: '📊',
          style: { background: '#333', color: '#fff', fontSize: '12px' },
        }
      );
    }, 400);

    return () => clearTimeout(timer);
  }, [period, currentData]);

  // -- Handlers --

  // レポート送信処理
  const handleSendReport = () => {
    setReportStatus('sent');
    const msg =
      period === 'monthly'
        ? 'IR資料と社内報を生成し、対象者へ配信しました！'
        : 'レポートを確定し、Slackとメールへ配信しました！';

    toast.success(msg, {
      icon: '🚀',
      duration: 4000,
      style: { borderRadius: '10px', background: '#333', color: '#fff' },
    });
  };

  // AIによるサマリ再生成処理
  const handleRewriteAI = () => {
    toast('AIがサマリを再生成しています...', { icon: '✨' });
    setTimeout(() => {
      setSummaryText(
        `【AI自動生成 (${period.toUpperCase()})】\n` +
          'ポジティブな要素を強調しました：\n' +
          '主要KPIは堅調に推移しており、組織的な課題解決に向けたアクションプランも明確化されています。次フェーズへの移行準備は順調です。'
      );
      toast.success('再生成完了');
    }, 1000);
  };

  // Sidekickのおすすめフィルタリング
  const activeRecommendations = useMemo(() => {
    return RECOMMENDATIONS.filter((rec) => rec.triggerPeriod.includes(period));
  }, [period]);

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative selection:bg-indigo-600">
      <Sidebar />

      {/* --- Main Content Layout --- */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* 1. Header (Control Panel) */}
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0 z-30 shadow-sm transition-all">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-500"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Period Selector Tabs */}
            <div className="flex items-center gap-2 bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
              {[
                { id: 'daily', label: '日次 (Daily)' },
                { id: 'weekly', label: '週次 (Weekly)' },
                { id: 'monthly', label: '月次 (Monthly)' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPeriod(p.id)}
                  className={`
                    px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all
                    ${
                      period === p.id
                        ? 'bg-white text-indigo-600 shadow-sm border border-slate-100'
                        : 'text-slate-400 hover:text-slate-600'
                    }
                  `}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block"></div>

            {/* Date Navigator */}
            <div className="flex items-center gap-2 hidden md:flex">
              <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400">
                <ChevronLeft size={16} />
              </button>
              <div className="flex items-center gap-2 px-2 text-sm font-bold text-slate-700 font-mono">
                <CalendarIcon size={14} className="text-slate-400" />
                {currentData.dateLabel}
              </div>
              <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Header Right Actions */}
          <div className="flex items-center gap-3">
            {/* Status Badge */}
            <div
              className={`
              px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-1.5
              ${
                reportStatus === 'sent'
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                  : reportStatus === 'reviewing'
                  ? 'bg-blue-50 text-blue-600 border-blue-200'
                  : 'bg-amber-50 text-amber-600 border-amber-200'
              }
            `}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  reportStatus === 'sent'
                    ? 'bg-emerald-500'
                    : reportStatus === 'reviewing'
                    ? 'bg-blue-500'
                    : 'bg-amber-500 animate-pulse'
                }`}
              ></span>
              {reportStatus === 'sent'
                ? 'Sent'
                : reportStatus === 'reviewing'
                ? 'Reviewing'
                : 'Draft'}
            </div>

            <div className="text-[10px] text-slate-400 font-medium text-right hidden lg:block leading-tight">
              Report Mode:
              <br />
              <span className="font-bold text-indigo-600">
                {currentData.mode}
              </span>
            </div>
          </div>
        </header>

        {/* 2. Body Container (2 Columns) */}
        <div
          className={`flex-1 flex overflow-hidden relative ${
            isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'
          } transition-opacity duration-300`}
        >
          {/* Loading Indicator Overlay */}
          {isLoading && (
            <div className="absolute inset-0 z-50 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
          )}

          {/* --- LEFT COLUMN: Report Body (Facts) --- */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10 scrollbar-hide space-y-10 pb-32">
            {/* Data Source Indicators (Daily only) */}
            {period === 'daily' && currentData.dataSource && (
              <div className="flex flex-wrap gap-2 animate-in fade-in slide-in-from-top-2">
                {currentData.dataSource.map((source) => (
                  <span
                    key={source}
                    className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 shadow-sm"
                  >
                    <Database size={10} className="text-indigo-400" /> {source}
                  </span>
                ))}
              </div>
            )}

            {/* A. Summary Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-500" />
                  {currentData.summaryTitle ||
                    (period === 'monthly'
                      ? '今月の経営ハイライト'
                      : 'エグゼクティブサマリ')}
                </h2>
                <div className="flex items-center gap-2">
                  <div
                    className={`
                    flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-sm
                    ${
                      currentData.weather === 'sunny'
                        ? 'bg-orange-50 border-orange-100 text-orange-600'
                        : currentData.weather === 'cloudy'
                        ? 'bg-slate-50 border-slate-200 text-slate-500'
                        : 'bg-blue-50 border-blue-100 text-blue-600'
                    }
                  `}
                  >
                    {currentData.weather === 'sunny' && <Sun size={16} />}
                    {currentData.weather === 'cloudy' && <Cloud size={16} />}
                    {currentData.weather === 'rainy' && <CloudRain size={16} />}
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {currentData.weather === 'sunny'
                        ? 'Excellent'
                        : currentData.weather === 'cloudy'
                        ? 'Stable'
                        : 'Risk'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Monthly Milestone Progress (OLD VERSION) - Keeping for fallback or removal */}
              {/* Note: This block is kept but can be replaced by the detailed milestone table below */}
              {/* {period === 'monthly' && currentData.milestone && !currentData.milestones && (...)} */}

              {/* Monthly Milestone (NEW DETAILED IMPLEMENTATION) */}
              {period === 'monthly' && currentData.milestones && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <h3 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                    <Flag size={16} className="text-blue-500" />{' '}
                    {currentData.milestoneTitle}
                  </h3>
                  <div className="grid grid-cols-1 gap-6">
                    {currentData.milestones.map((cat, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm break-inside-avoid"
                      >
                        <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <cat.icon size={18} className={cat.color} />
                            <span className="text-sm font-black text-slate-800">
                              {cat.category}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                            {cat.description}
                          </span>
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="bg-white text-slate-400 border-b border-slate-50">
                            <tr>
                              <th className="px-4 py-2 font-medium w-1/3">
                                項目名
                              </th>
                              <th className="px-4 py-2 font-medium w-24">
                                期限 (予/実)
                              </th>
                              <th className="px-4 py-2 font-medium w-20 text-center">
                                Status
                              </th>
                              <th className="px-4 py-2 font-medium">
                                差異理由 / 状況
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {cat.items.map((item, i) => (
                              <tr key={i} className="hover:bg-slate-50/50">
                                <td className="px-4 py-3 font-bold text-slate-700 align-top">
                                  {item.item}
                                </td>
                                <td className="px-4 py-3 text-slate-500 align-top font-mono">
                                  <div className="text-[10px] text-slate-400">
                                    Plan: {item.plan}
                                  </div>
                                  <div
                                    className={`font-bold ${
                                      item.status === 'delayed' ||
                                      item.status === 'critical'
                                        ? 'text-rose-600'
                                        : 'text-slate-700'
                                    }`}
                                  >
                                    Act: {item.actual}
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-center align-top">
                                  <MilestoneStatusBadge status={item.status} />
                                </td>
                                <td className="px-4 py-3 text-slate-500 leading-relaxed align-top">
                                  {item.reason}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Weekly Highlights List */}
              {period === 'weekly' && currentData.highlightsList && (
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm mb-4">
                  <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-3">
                    {currentData.highlightsTitle}
                  </h3>
                  <ul className="space-y-2">
                    {currentData.highlightsList.map((hl, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm font-bold text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-emerald-500 mt-0.5"
                        />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur group-hover:opacity-40 transition duration-500"></div>
                <div className="relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-100 rounded-lg text-indigo-600">
                        <Bot size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-500">
                        AI Generated Insight ({period})
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleRewriteAI}
                        className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1"
                      >
                        <RefreshCwIcon size={10} /> AI再生成
                      </button>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        <Edit3 size={14} />
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <textarea
                      className="w-full h-32 p-3 bg-slate-50 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none resize-none leading-relaxed"
                      value={summaryText}
                      onChange={(e) => setSummaryText(e.target.value)}
                    />
                  ) : (
                    <p className="text-sm font-medium text-slate-700 leading-7 whitespace-pre-wrap">
                      {summaryText}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* B. KPI Section (Variable per Period) */}
            <section className="space-y-4">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <Activity size={18} className="text-emerald-500" />
                {currentData.kpisTitle || '重要KPI'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentData.kpis?.map((kpi, idx) => (
                  <KPICard
                    key={idx}
                    title={kpi.title}
                    value={kpi.value}
                    unit={kpi.unit}
                    diff={kpi.diff}
                    trend={kpi.trend}
                    data={kpi.data}
                    color={kpi.color}
                    source={kpi.source}
                  />
                ))}
              </div>
            </section>

            {/* C. Alerts / Issues / Board Issues */}
            {currentData.alerts && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Megaphone size={18} className="text-rose-500" />
                  {currentData.alertsTitle}
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {currentData.alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start gap-4"
                    >
                      <div className="p-2 bg-white rounded-lg text-rose-500 shadow-sm shrink-0">
                        <AlertTriangle size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-rose-800 leading-tight">
                          Alert Level: {alert.level}
                        </h4>
                        <p className="text-xs font-medium text-rose-600 mt-1">
                          {alert.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Meeting Timeline & Highlights */}
            {period !== 'monthly' && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Coffee size={18} className="text-slate-500" />
                  {currentData.meetingsTitle}
                </h2>
                <div className="relative pl-4 space-y-6">
                  <div className="absolute top-2 left-[19px] bottom-2 w-0.5 bg-slate-200 rounded-full"></div>
                  {currentData.meetings?.map((log) => (
                    <div
                      key={log.id}
                      className="relative flex gap-6 items-start group"
                    >
                      <div className="w-2.5 h-2.5 bg-white border-[3px] border-indigo-500 rounded-full mt-2 relative z-10 shadow-sm group-hover:scale-125 transition-transform"></div>
                      <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="text-sm font-black text-slate-900">
                              {log.title}
                            </h4>
                            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mt-1">
                              <Clock size={10} /> {log.time}{' '}
                              {log.source && `• via ${log.source}`}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            {log.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold uppercase rounded-md tracking-wider"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                          <div className="flex gap-2 items-start">
                            <CheckCircle2
                              size={14}
                              className="text-indigo-600 mt-0.5 shrink-0"
                            />
                            <p className="text-xs font-medium text-slate-700 leading-relaxed">
                              {log.summary}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Daily ToDo (Daily Only) */}
            {period === 'daily' && currentData.todos && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <CalendarCheck size={18} className="text-slate-500" />
                  {currentData.todoTitle}
                </h2>
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                    <tbody className="divide-y divide-slate-50">
                      {currentData.todos.map((todo) => (
                        <tr key={todo.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 flex items-center gap-3">
                            <div className="w-4 h-4 rounded border border-slate-300"></div>
                            <span className="text-sm font-bold text-slate-700">
                              {todo.content}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                              {todo.owner}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 未解決課題への着手状況 (Weekly New Section) */}
            {period === 'weekly' && currentData.outstandingIssues && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <History size={18} className="text-orange-500" />
                  {currentData.outstandingIssuesTitle}
                </h2>
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                    <tbody className="divide-y divide-slate-50">
                      {currentData.outstandingIssues.map((issue) => (
                        <tr key={issue.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <StatusBadge status={issue.status} />
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-slate-800">
                              {issue.title}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              進捗: {issue.progress}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="text-right">
                              <p className="text-xs font-bold text-slate-600">
                                {issue.owner}
                              </p>
                              <p className="text-[10px] text-red-500 font-bold">
                                {issue.due}
                              </p>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Issues / Todos / New Tasks */}
            <section className="space-y-4">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <ListChecks size={18} className="text-indigo-500" />
                {currentData.newTasksTitle ||
                  currentData.todoTitle ||
                  currentData.issuesTitle}
              </h2>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        ステータス
                      </th>
                      <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        内容
                      </th>
                      <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        担当 / 期限
                      </th>
                      <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">
                        アクション
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {(
                      currentData.newTasks ||
                      currentData.issues ||
                      currentData.todos
                    )?.map((issue) => (
                      <tr
                        key={issue.id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          {issue.status ? (
                            <StatusBadge status={issue.status} />
                          ) : (
                            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                          )}
                          {issue.state && (
                            <span className="ml-2 text-[10px] text-slate-500">
                              ({issue.state})
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-800">
                            {issue.title || issue.content}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-[9px] font-black text-indigo-600">
                              {issue.owner?.charAt(0) || 'U'}
                            </div>
                            <span className="text-xs font-medium text-slate-600">
                              {issue.owner}
                            </span>
                          </div>
                          {issue.due && (
                            <p className="text-[10px] text-slate-400 font-medium pl-7">
                              Due: {issue.due}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-300 hover:text-indigo-500 transition-colors p-2 rounded-lg hover:bg-indigo-50">
                            <Bell size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Monthly Department Highlights */}
            {period === 'monthly' && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Layers size={18} className="text-indigo-500" />
                  {currentData.highlightsTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentData.highlights?.map((hl, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
                    >
                      <div
                        className={`
                        w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                        ${
                          hl.status === 'good'
                            ? 'bg-emerald-50 text-emerald-600'
                            : hl.status === 'bad'
                            ? 'bg-rose-50 text-rose-600'
                            : 'bg-slate-50 text-slate-500'
                        }
                      `}
                      >
                        {hl.status === 'good' ? (
                          <TrendingUp size={20} />
                        ) : hl.status === 'bad' ? (
                          <AlertTriangle size={20} />
                        ) : (
                          <Activity size={20} />
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-1">
                          {hl.section}
                        </h4>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed">
                          {hl.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Weekly StartPass Info Section (Main Column) */}
            {period === 'weekly' && currentData.startpassInfo && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <Handshake size={18} className="text-rose-500" />
                  {currentData.startpassTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentData.startpassInfo.map((info, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all group relative overflow-hidden flex flex-col justify-between"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <info.icon size={60} />
                      </div>
                      <div className="relative z-10">
                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded mb-2 inline-block">
                          {info.category}
                        </span>
                        <h5 className="text-sm font-black text-slate-900 mb-2">
                          {info.title}
                        </h5>
                        <p className="text-xs font-medium text-slate-600 leading-relaxed mb-4">
                          {info.content}
                        </p>
                      </div>
                      <button className="text-xs font-black text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all relative z-10">
                        {info.action} <ArrowRight size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Appendix (Monthly Only) */}
            {period === 'monthly' && currentData.appendix && (
              <section className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                  <FileText size={18} className="text-slate-400" />
                  アペンディクス (詳細資料)
                </h2>
                <div className="flex flex-wrap gap-3">
                  {currentData.appendix.map((item, idx) => (
                    <button
                      key={idx}
                      className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2"
                    >
                      <FileSpreadsheet size={14} className="text-emerald-500" />
                      {item}
                    </button>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* --- RIGHT COLUMN: Solution Sidekick (Persistent) --- */}
          <aside className="w-[360px] border-l border-slate-200 bg-white overflow-y-auto hidden xl:flex flex-col relative z-20 shadow-[-4px_0_20px_rgba(0,0,0,0.02)]">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 sticky top-0 z-10 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg text-white shadow-lg">
                  <BrainCircuit size={16} />
                </div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                  StartPass IQ
                </h3>
              </div>
              <p className="text-[10px] font-medium text-slate-500 pl-9 leading-tight">
                {period === 'daily'
                  ? "Today's MVP & Focus"
                  : 'Context-aware recommendations'}
              </p>
            </div>

            <div className="p-6 space-y-8 pb-32">
              {/* MVP Card (Daily Only) */}
              {period === 'daily' && currentData.mvp && (
                <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-500">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Trophy size={12} className="text-yellow-500" /> 本日のMVP
                  </h4>
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200 p-5 text-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white border-4 border-yellow-100 flex items-center justify-center text-xl font-black text-yellow-600 shadow-md">
                      {currentData.mvp.avatar}
                    </div>
                    <p className="text-lg font-black text-slate-900 mb-1">
                      {currentData.mvp.name}
                    </p>
                    <p className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">
                      {currentData.mvp.role} / {currentData.mvp.department}
                    </p>
                    <div className="bg-white/60 rounded-xl p-3 text-xs font-medium text-slate-700 italic border border-yellow-100 leading-relaxed">
                      "{currentData.mvp.reason}"
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic Recommendations (Sidekick) - Weekly以外でも表示 */}
              {activeRecommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-500"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      {rec.type === 'talent' && <Users size={12} />}
                      {rec.type === 'benefit' && <Zap size={12} />}
                      {rec.type === 'finance' && <Landmark size={12} />}
                      {rec.type === 'event' && <GraduationCap size={12} />}
                      {rec.type === 'concierge' && <Megaphone size={12} />}
                      {rec.title}
                    </h4>
                  </div>

                  <div
                    className={`
                    rounded-2xl border p-1 shadow-sm hover:shadow-lg transition-all group
                    ${
                      rec.type === 'benefit'
                        ? 'bg-white border-emerald-100 hover:border-emerald-300'
                        : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'
                    }
                  `}
                  >
                    <div className="p-4 relative overflow-hidden">
                      {/* Decoration for Benefit */}
                      {rec.type === 'benefit' && (
                        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
                      )}

                      <div className="relative z-10">
                        {rec.type === 'benefit' && (
                          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                            Cost Reduction
                          </p>
                        )}

                        <h5 className="text-sm font-black text-slate-900 mb-1 leading-tight">
                          {rec.title}
                        </h5>
                        <p className="text-xs text-slate-500 mb-3 leading-relaxed font-medium">
                          {rec.description}
                        </p>

                        {/* Specific Content per Type */}
                        {rec.type === 'talent' && (
                          <div className="bg-white rounded-xl border border-slate-100 p-3 flex items-center gap-3 mb-3 shadow-sm">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-black text-sm">
                              KS
                            </div>
                            <div>
                              <p className="text-xs font-black text-slate-900">
                                {rec.items[0].role}
                              </p>
                              <p className="text-[10px] font-bold text-slate-400">
                                Match:{' '}
                                <span className="text-emerald-500">
                                  {rec.matchScore}%
                                </span>
                              </p>
                            </div>
                          </div>
                        )}

                        {rec.type === 'benefit' && (
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-black text-slate-900">
                              {rec.savings}{' '}
                              <span className="text-[10px] text-slate-400 font-bold">
                                OFF
                              </span>
                            </span>
                            <button className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-black uppercase tracking-wide hover:bg-emerald-600 transition-colors shadow-sm">
                              申請する
                            </button>
                          </div>
                        )}

                        {rec.type === 'event' && (
                          <p className="text-[10px] font-mono text-indigo-600 mb-2">
                            {rec.date}
                          </p>
                        )}

                        {rec.type !== 'benefit' && (
                          <button className="w-full py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-md active:scale-95 flex items-center justify-center gap-2">
                            詳細を見る <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Concierge */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm shrink-0">
                  <Lightbulb size={18} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">
                    解決策が見つからない場合
                  </p>
                  <button className="text-xs font-black text-indigo-600 hover:underline">
                    コンシェルジュに相談
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* 3. Footer (Action Bar) */}
        <footer className="h-20 bg-white border-t border-slate-200 shrink-0 px-8 flex items-center justify-between relative z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowPreview(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
            >
              <Printer size={16} />{' '}
              <span className="hidden sm:inline">プレビュー (PDF)</span>
            </button>
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div className="flex items-center gap-4 hidden sm:flex">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 rounded border border-slate-300 flex items-center justify-center bg-indigo-600 border-indigo-600 transition-colors">
                  <Check size={10} className="text-white" />
                </div>
                <span className="text-xs font-bold text-slate-700">
                  Slack (#general)
                </span>
              </label>
              {period === 'monthly' && (
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-4 h-4 rounded border border-slate-300 group-hover:border-indigo-400 transition-colors bg-white"></div>
                  <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700">
                    Email (Investors)
                  </span>
                </label>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-6 py-3 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition-all">
              下書き保存
            </button>
            <button
              onClick={handleSendReport}
              className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all flex items-center gap-2 group"
            >
              <currentData.outputIcon
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
              {currentData.outputLabel}
            </button>
          </div>
        </footer>

        {/* --- PDF Preview Modal (HTML Implementation) --- */}
        {showPreview && (
          <ReportPreviewModal
            data={currentData}
            period={period}
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </div>
  );
}

// ============================================================================
// PDF PREVIEW COMPONENT (HTML/CSS)
// ============================================================================
// [CRITICAL FIX] 印刷ボタン押下時に「空白」になる問題を解決。
// 印刷時(@media print)に、不要な親要素をすべて非表示にし、
// #printable-content のみを絶対配置で表示するCSSロジックを実装しています。
// また、プレビュー画面の下部見切れを解消するため、スクロール領域にpadding-bottom (pb-32) を追加。
const ReportPreviewModal = ({ data, period, onClose }) => {
  const componentRef = useRef();

  const handlePrint = () => {
    window.print();
  };

  // Use Portal to render directly into document.body
  // This bypasses any overflow:hidden styles on parent containers
  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl h-full flex flex-col overflow-hidden relative">
        {/* Modal Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-slate-50/50 shrink-0">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <Printer size={16} className="text-indigo-600" /> Report Preview
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              PDF保存 / 印刷
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Content (A4 Paper Simulation) */}
        {/* FIX: pb-32 added to ensure content is not cut off at the bottom of the modal */}
        <div className="flex-1 overflow-auto p-8 bg-slate-100 flex justify-center print:p-0 print:bg-white print:overflow-visible print:block pb-32">
          <div
            id="printable-content"
            ref={componentRef}
            className="bg-white w-[210mm] min-h-[297mm] shadow-xl p-[15mm] text-slate-900 print:shadow-none print:w-full print:h-auto print:absolute print:top-0 print:left-0"
          >
            {/* Report Header */}
            <div className="border-b-2 border-indigo-600 pb-4 mb-8 flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                  {data.reportTitle ||
                    (period === 'daily'
                      ? 'StartPass 日次レポート'
                      : period === 'weekly'
                      ? 'StartPass 週次レポート'
                      : 'StartPass 月次戦略レポート')}
                </h1>
                <p className="text-sm font-medium text-slate-500">
                  {data.dateLabel}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  StartPass AI
                </p>
                <p className="text-xs text-slate-400">
                  Generated on {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* 1. Summary */}
            <div className="mb-8 break-inside-avoid">
              <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3 uppercase tracking-wider">
                {data.summaryTitle}
              </h2>
              <div className="bg-slate-50 p-4 rounded-xl text-sm font-medium text-slate-700 leading-relaxed border border-slate-100">
                {data.summary}
              </div>
            </div>

            {/* 2. Key Metrics */}
            <div className="mb-8 break-inside-avoid">
              <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-emerald-500 pl-3 uppercase tracking-wider">
                {data.kpisTitle || '重要KPI'}
              </h2>
              <table className="w-full border-collapse border border-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 uppercase text-left">
                      指標
                    </th>
                    <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 uppercase text-right">
                      実績
                    </th>
                    <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 uppercase text-right">
                      差分
                    </th>
                    <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 uppercase text-center">
                      トレンド
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.kpis?.map((kpi, idx) => (
                    <tr key={idx}>
                      <td className="border border-slate-200 p-3 text-sm font-bold text-slate-700">
                        {kpi.title}
                      </td>
                      <td className="border border-slate-200 p-3 text-sm font-bold text-slate-900 text-right">
                        {kpi.value}{' '}
                        <span className="text-xs text-slate-400">
                          {kpi.unit}
                        </span>
                      </td>
                      <td
                        className={`border border-slate-200 p-3 text-sm font-bold text-right ${
                          kpi.diff.includes('-') || kpi.diff.includes('未達')
                            ? 'text-rose-600'
                            : 'text-emerald-600'
                        }`}
                      >
                        {kpi.diff}
                      </td>
                      <td className="border border-slate-200 p-3 text-center text-slate-400">
                        {kpi.trend === 'up' ? '↗' : '↘'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 3. Alerts */}
            {data.alerts && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-rose-500 pl-3 uppercase tracking-wider">
                  {data.alertsTitle || '重要事項（アラート）'}
                </h2>
                {data.alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="mb-2 text-sm text-rose-700 font-bold flex items-start gap-2"
                  >
                    <span className="text-rose-500">●</span> {alert.content}
                  </div>
                ))}
              </div>
            )}

            {/* 4. Highlights (Weekly Only) */}
            {data.highlightsList && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-amber-400 pl-3 uppercase tracking-wider">
                  {data.highlightsTitle}
                </h2>
                <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                  {data.highlightsList.map((hl, idx) => (
                    <li key={idx}>
                      <b>{hl}</b>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* NEW: Monthly Milestone (DETAILED) */}
            {period === 'monthly' && data.milestones && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3 uppercase tracking-wider">
                  {data.milestoneTitle}
                </h2>
                <div className="space-y-4">
                  {data.milestones.map((cat, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-lg overflow-hidden break-inside-avoid"
                    >
                      <div className="bg-slate-50 px-3 py-2 border-b border-slate-100 flex items-center gap-2">
                        <cat.icon size={14} className={cat.color} />
                        <span className="text-xs font-black text-slate-700">
                          {cat.category}
                        </span>
                      </div>
                      <table className="w-full text-left text-[10px]">
                        <thead className="bg-white text-slate-400 border-b border-slate-50">
                          <tr>
                            <th className="px-3 py-2 font-medium w-1/3">
                              項目名
                            </th>
                            <th className="px-3 py-2 font-medium w-24">
                              期限 (予/実)
                            </th>
                            <th className="px-3 py-2 font-medium w-16 text-center">
                              Status
                            </th>
                            <th className="px-3 py-2 font-medium">
                              差異理由 / 状況
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {cat.items.map((item, i) => (
                            <tr key={i}>
                              <td className="px-3 py-2 font-bold text-slate-700">
                                {item.item}
                              </td>
                              <td className="px-3 py-2 text-slate-500">
                                <div>{item.plan}</div>
                                <div
                                  className={`font-bold ${
                                    item.status === 'delayed' ||
                                    item.status === 'critical'
                                      ? 'text-rose-600'
                                      : 'text-slate-600'
                                  }`}
                                >
                                  {item.actual}
                                </div>
                              </td>
                              <td className="px-3 py-2 text-center">
                                <MilestoneStatusBadge status={item.status} />
                              </td>
                              <td className="px-3 py-2 text-slate-500 leading-tight">
                                {item.reason}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Outstanding Issues (Weekly New Section) */}
            {data.outstandingIssues && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-orange-500 pl-3 uppercase tracking-wider">
                  {data.outstandingIssuesTitle}
                </h2>
                <table className="w-full border-collapse border border-slate-200 text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 text-left">
                        課題
                      </th>
                      <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 text-left">
                        進捗
                      </th>
                      <th className="border border-slate-200 p-2 text-xs font-black text-slate-500 text-left">
                        担当
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.outstandingIssues.map((issue) => (
                      <tr key={issue.id}>
                        <td className="border border-slate-200 p-2 font-bold">
                          {issue.title}
                        </td>
                        <td className="border border-slate-200 p-2">
                          {issue.progress}
                        </td>
                        <td className="border border-slate-200 p-2">
                          {issue.owner}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 6. Meetings / New Tasks */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-slate-400 pl-3 uppercase tracking-wider">
                  {data.meetingsTitle || '会議サマリ'}
                </h2>
                <ul className="text-sm text-slate-600 space-y-2">
                  {data.meetings?.map((m) => (
                    <li key={m.id} className="border-b border-slate-100 pb-1">
                      <span className="font-bold text-slate-800">
                        {m.title}
                      </span>
                      : {m.summary}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-blue-400 pl-3 uppercase tracking-wider">
                  {data.newTasksTitle || '新規タスク'}
                </h2>
                <ul className="text-sm text-slate-600 space-y-2">
                  {(data.newTasks || data.issues || data.todos)?.map((i) => (
                    <li
                      key={i.id}
                      className="border-b border-slate-100 pb-1 flex justify-between"
                    >
                      <span>{i.title || i.content}</span>
                      <span className="text-xs font-bold bg-slate-100 px-1 rounded ml-2 h-fit">
                        {i.owner}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* NEW: Monthly Department Progress */}
            {data.departmentProgress && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3 uppercase tracking-wider">
                  {data.departmentProgressTitle}
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {data.departmentProgress.map((dp, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 p-3 rounded-lg"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-black text-slate-700">
                          {dp.department}
                        </span>
                        {dp.status === 'good' && (
                          <TrendingUp size={14} className="text-emerald-500" />
                        )}
                        {dp.status === 'bad' && (
                          <AlertTriangle size={14} className="text-rose-500" />
                        )}
                        {dp.status === 'neutral' && (
                          <Activity size={14} className="text-slate-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{dp.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* NEW: Monthly Reports (Important & Shareholder) */}
            {(data.importantReports || data.shareholderIssues) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 break-inside-avoid">
                {data.importantReports && (
                  <div>
                    <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-rose-400 pl-3 uppercase tracking-wider">
                      {data.importantReportsTitle}
                    </h2>
                    <ul className="text-sm text-slate-700 space-y-2">
                      {data.importantReports.map((item, idx) => (
                        <li
                          key={idx}
                          className="border-b border-slate-100 pb-1"
                        >
                          {item.content}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {data.shareholderIssues && (
                  <div>
                    <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-blue-400 pl-3 uppercase tracking-wider">
                      {data.shareholderIssuesTitle}
                    </h2>
                    <ul className="text-sm text-slate-700 space-y-2">
                      {data.shareholderIssues.map((item, idx) => (
                        <li
                          key={idx}
                          className="border-b border-slate-100 pb-1"
                        >
                          {item.content}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 7. StartPass Recommended Actions (Weekly Only) */}
            {period === 'weekly' && data.startpassInfo && (
              <div className="mb-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100 break-inside-avoid">
                <h2 className="text-lg font-black text-indigo-900 mb-3 flex items-center gap-2">
                  <Sparkles size={18} /> StartPass Recommended Actions
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {data.startpassInfo.map((info, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm"
                    >
                      <p className="text-xs font-black text-indigo-500 mb-1">
                        {info.category}
                      </p>
                      <p className="text-xs font-bold text-slate-700">
                        {info.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appendix (Monthly) */}
            {data.appendix && (
              <div className="mb-8 break-inside-avoid">
                <h2 className="text-lg font-black text-slate-800 mb-3 border-l-4 border-slate-400 pl-3 uppercase tracking-wider">
                  {data.appendixTitle}
                </h2>
                <div className="flex gap-2 flex-wrap">
                  {data.appendix.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-100 text-xs font-bold text-slate-600 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-10 pt-4 border-t border-slate-200 text-center text-xs text-slate-400">
              © 2026 StartPass Inc. Confidential. Generated via Smart Report
              Hub.
            </div>
          </div>
        </div>
      </div>

      {/* Print Specific Styles (Crucial for fixing blank page issues) 
        This overrides all visibility to hide the app UI and only show the #printable-content div.
      */}
      <style>{`
        @media print {
          /* Hide everything in body */
          body > * { display: none !important; }
          
          /* But show the portal root (if separate) or just the modal content */
          /* Since we use Portal to document.body, this div is a direct child */
          
          /* Target the specific modal container */
          .fixed.inset-0 {
            display: block !important;
            position: relative !important;
            inset: auto !important;
            width: 100% !important;
            height: auto !important;
            background: white !important;
            z-index: 9999 !important;
          }

          /* Hide header/close button when printing */
          .h-16.border-b { display: none !important; }

          /* Reset Scroll Container */
          .flex-1.overflow-auto {
            overflow: visible !important;
            height: auto !important;
            display: block !important;
            padding: 0 !important;
          }

          /* Target the A4 Paper */
          #printable-content {
            display: block !important;
            visibility: visible !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            position: static !important;
          }
          
          /* Ensure Content is visible */
          #printable-content * {
            visibility: visible !important;
          }
          
          /* Force colors */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>,
    document.body // Render portal directly to body to bypass #root overflow restrictions
  );
};

// --- Sub Components (Helper Functions) ---

function KPICard({ title, value, unit, diff, trend, data, color, source }) {
  // 安全対策: dataがundefinedの場合は空配列を使用
  const safeData = data || [];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {title}
        </h3>
        <span
          className={`
          flex items-center gap-1 text-[10px] font-black px-1.5 py-0.5 rounded
          ${
            trend === 'up'
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-rose-50 text-rose-600'
          }
        `}
        >
          {trend === 'up' ? (
            <TrendingUp size={10} />
          ) : (
            <TrendingDown size={10} />
          )}
          {diff}
        </span>
      </div>
      <div className="text-2xl font-black text-slate-900 tracking-tight mb-4 flex items-baseline gap-1">
        {value} <span className="text-xs font-bold text-slate-400">{unit}</span>
      </div>

      {/* Source Label (if any) */}
      {source && (
        <div className="absolute top-5 right-5 text-[9px] font-bold text-slate-300 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          via {source}
        </div>
      )}

      {/* Sparkline Chart */}
      <div className="h-12 w-full -ml-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={safeData}>
            <defs>
              <linearGradient
                id={`gradient-${title}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#gradient-${title})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    critical: 'bg-rose-100 text-rose-600 border-rose-200',
    progress: 'bg-blue-50 text-blue-600 border-blue-200',
    blocked: 'bg-slate-100 text-slate-500 border-slate-200',
    done: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    urgent: 'bg-amber-100 text-amber-600 border-amber-200',
    wip: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  };

  const labels = {
    critical: 'Critical',
    progress: 'In Progress',
    blocked: 'Blocked',
    done: 'Done',
    urgent: 'Urgent',
    wip: 'WIP',
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// Milestone Status Badge
function MilestoneStatusBadge({ status }) {
  const styles = {
    done: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    delayed: 'bg-rose-50 text-rose-600 border-rose-200',
    on_track: 'bg-blue-50 text-blue-600 border-blue-200',
    critical: 'bg-red-100 text-red-700 border-red-200 animate-pulse',
    not_started: 'bg-slate-100 text-slate-500 border-slate-200',
  };

  const labels = {
    done: '完了',
    delayed: '遅延',
    on_track: '順調',
    critical: '要対応',
    not_started: '未着手',
  };

  return (
    <span
      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// Icon wrapper for Refresh
function RefreshCwIcon({ size, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  );
}
