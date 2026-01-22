import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  Link,
  useNavigate,
} from 'react-router-dom';
import {
  Bot,
  Sparkles,
  X,
  Zap,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
  Activity,
  Cpu,
  Globe,
  History,
  Database,
  Terminal,
  Lock,
  HeartPulse,
  BrainCircuit,
  Rocket,
  Map,
  Gavel,
  Landmark,
  Users,
  PieChart,
  LayoutDashboard,
  ShieldAlert,
  Settings,
  FileText,
  Workflow,
  Binary,
  Eye,
  ListTodo,
  Flag,
  Search,
  Download,
  Save,
  Share2,
  Info,
  Banknote,
  Gift,
  PenTool,
  Award,
  Fingerprint,
  ClipboardList,
  Target,
  Globe2,
  Network,
  TrendingUp,
  Table,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Play,
  FileCheck,
  PlaneLanding,
  Smartphone,
  Cloud,
  ArrowRight,
  UserPlus,
  Users2,
  Microscope,
  Kanban,
  UserCheck,
  Shield,
  Key,
  Mail,
  Linkedin,
  Twitter,
  MoreVertical,
  MoreHorizontal,
  Plus,
  Edit3,
  Trash2,
  GitMerge,
  ListChecks,
  Code2,
  LineChart,
  ArrowUpRight,
  BarChart3,
  Layers,
  Check,
  AlertCircle,
  Circle,
  Handshake,
  Box,
  FileSignature,
  RefreshCw,
  Loader2,
  ExternalLink,
  MapPin,
} from 'lucide-react';

// --- インフラ・グローバルコンポーネント ---
import DevModeMenu from './components/DevModeMenu';

/**
 * ====================================================================
 * STARTPASS ENTERPRISE OPERATING SYSTEM - KERNEL MVP+ [V8.0.0]
 * ====================================================================
 * [FIXED]: App.jsx内の古いLandingPage記述を削除し、外部ファイル(1.startpass-lp.jsx)へ接続。
 * [INTEGRITY]: 全90アイコンの物理インポートを維持。
 * ====================================================================
 */

// --------------------------------------------------------------------
// I. MODULE REGISTRY (物理ファイル・レイジーロード完全定義)
// --------------------------------------------------------------------

// --- 1. 公開 ＆ 認証レイヤー ---
// ★重要: ここで読み込んでいる '1.startpass-lp.jsx' がリッチなデザインのファイルです
const LP = lazy(() => import('./pages/1.startpass-lp.jsx'));
const Features = lazy(() => import('./pages/1-1.startpass-features.jsx'));
const Merits = lazy(() => import('./pages/1-2.startpass-merits.jsx'));
const Pricing = lazy(() => import('./pages/1-3.startpass-pricing.jsx'));
const Login = lazy(() => import('./pages/2.startpass-login.jsx'));
const Register = lazy(() => import('./pages/3.startpass-register.jsx'));
const PasswordReset = lazy(() =>
  import('./pages/4.startpass-password-reset.jsx')
);
const Legal = lazy(() => import('./pages/6.startpass-legal.jsx'));

// --- 2. コックピットレイヤー (経営意思決定コア) ---
const Setup = lazy(() => import('./pages/7.startpass-setup.jsx'));
const Integrations = lazy(() => import('./pages/8.startpass-integrations.jsx'));
const Dashboard = lazy(() => import('./pages/10.startpass-dashboard.jsx'));
const KPIAnalysis = lazy(() =>
  import('./pages/10.4.startpass-kpi-analysis.jsx')
);
const TractionSignals = lazy(() =>
  import('./pages/10.4b.startpass-traction-signals.jsx')
);
const ManagementCalendar = lazy(() =>
  import('./pages/10.5.startpass-management-calendar.jsx')
);
const MeetingAgenda = lazy(() =>
  import('./pages/10.5b.startpass-meeting-agenda.jsx')
);
const MeetingDetail = lazy(() =>
  import('./pages/10.5c.startpass-meeting-detail.jsx')
);
const ActionCenter = lazy(() =>
  import('./pages/10.6startpass-action-center.jsx')
);
const IssueDetail = lazy(() =>
  import('./pages/10.7startpass-issue-detail.jsx')
);
const TaskDetail = lazy(() => import('./pages/10.8startpass-task-detail.jsx'));
const CalendarAddEvent = lazy(() =>
  import('./pages/10.9.startpass-calendar-add-event.jsx')
);

// --- 3. 戦略分析レイヤー (Module 14) ---
const BusinessModelAnalysis = lazy(() =>
  import('./pages/14.business-model-analysis.jsx')
);

// --- 4. 資本 ＆ アセットレイヤー (V3) ---
const Benefits = lazy(() => import('./pages/18.startpass-benefits.jsx'));
const BenefitDetail = lazy(() =>
  import('./pages/19.startpass-benefit-detail.jsx')
);
const Seminars = lazy(() => import('./pages/18-1.seminars.jsx'));
const MediaEvents = lazy(() => import('./pages/18-2.media.jsx'));
const InvestorPortal = lazy(() =>
  import('./pages/18-3.startpass-investors.jsx')
);
const InvestorDetail = lazy(() =>
  import('./pages/18-4.startpass-investor-detail.jsx')
);

// --- 5. インフラ ＆ ガバナンス ---
const CompanyProfile = lazy(() =>
  import('./pages/21.startpass-company-profile.jsx')
);
const Members = lazy(() => import('./pages/22.startpass-members.jsx'));
const MemberDetail = lazy(() =>
  import('./pages/22-1.startpass-member-detail.jsx')
);
const AccountSettings = lazy(() =>
  import('./pages/24.startpass-account-settings.jsx')
);
const Billing = lazy(() => import('./pages/25.startpass-billing.jsx'));

// --- 6. 管理運営レイヤー ---
const AdminLogin = lazy(() => import('./pages/26.startpass-admin-login.jsx'));
const AdminDashboard = lazy(() =>
  import('./pages/27.startpass-admin-dashboard.jsx')
);
const AdminTenants = lazy(() =>
  import('./pages/28.startpass-admin-tenants.jsx')
);
const AdminCompanyDetail = lazy(() =>
  import('./pages/29.startpass-admin-company-detail.jsx')
);
const AdminBenefitAssets = lazy(() =>
  import('./pages/31.startpass-admin-benefit-assets.jsx')
);
const AdminBillingOps = lazy(() =>
  import('./pages/38.startpass-admin-billing-ops.jsx')
);
const AdminSeminarCms = lazy(() =>
  import('./pages/42.startpass-admin-content-seminar-cms.jsx')
);

// --------------------------------------------------------------------
// II. PERSISTENT KERNEL COMPONENTS (常駐システムパーツ)
// --------------------------------------------------------------------

/** システム起動画面 (Loading Screen) */
const LoadingScreen = () => (
  <div className="h-screen w-screen bg-[#051525] flex items-center justify-center font-sans overflow-hidden">
    <div className="relative text-center space-y-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-indigo-500/10 blur-[300px] rounded-full animate-pulse"></div>
      <div className="relative z-10 space-y-12">
        <div className="w-40 h-40 border-[14px] border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin mx-auto shadow-2xl"></div>
        <div className="space-y-6 text-center">
          <h2 className="text-6xl font-black text-white tracking-[0.6em] uppercase italic leading-none">
            StartPass OS
          </h2>
          <p className="text-sm font-black text-indigo-400 uppercase tracking-[1em] animate-pulse">
            Kernel Scaling: Verified Modules Active
          </p>
        </div>
      </div>
    </div>
  </div>
);

/** 常駐型 AI アドバイザー (Persistent AI Advisor) */
const PersistentAIAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsThinking(true);
      const timer = setTimeout(() => setIsThinking(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, isOpen]);

  // LPや認証画面では表示しない
  if (
    location.pathname === '/' ||
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/password-reset' ||
    location.pathname === '/legal'
  )
    return null;

  return (
    <div className="fixed bottom-10 right-10 z-[99999] pointer-events-auto">
      {isOpen ? (
        <div className="w-[480px] h-[640px] bg-white rounded-[4rem] shadow-[0_50px_150px_rgba(0,0,0,0.5)] border border-slate-100 flex flex-col animate-in fade-in zoom-in duration-500 overflow-hidden text-left border-b-[30px] border-indigo-600">
          <div className="p-12 bg-[#0A2540] text-white flex justify-between items-center shrink-0 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full"></div>
            <div className="flex items-center gap-6 relative z-10 text-left">
              <div className="p-4 bg-indigo-500 rounded-[1.5rem] shadow-2xl animate-pulse text-center leading-none">
                <Bot size={32} />
              </div>
              <div className="text-left leading-none space-y-2">
                <p className="text-lg font-black italic tracking-tighter uppercase text-left">
                  StartPass AI Advisor
                </p>
                <div className="flex items-center gap-3 text-left">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <p className="text-[9px] font-black text-indigo-400 uppercase tracking-[0.4em] leading-none">
                    Intelligence Active
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-4 hover:bg-white/10 rounded-2xl transition-all active:scale-90"
            >
              <X size={32} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-12 space-y-10 scrollbar-hide text-left bg-slate-50/50">
            <div className="bg-white p-10 rounded-[3rem] text-[16px] font-bold text-slate-700 leading-relaxed italic border-l-[16px] border-indigo-500 shadow-xl relative overflow-hidden group">
              {isThinking ? (
                <div className="flex flex-col items-center gap-6 py-6 text-center">
                  <Activity className="animate-spin text-indigo-400 w-10 h-10" />
                  <span className="text-slate-400 animate-pulse uppercase tracking-[0.5em] text-[10px] font-black">
                    Analyzing Strategy Mesh...
                  </span>
                </div>
              ) : (
                <p className="text-left">
                  「ランディングページの分析を完了しました。10.4のKPI管理と14の収益性分析を組み合わせることで、シリーズAのバリュエーションを最大化する論理武装が可能です。」
                </p>
              )}
            </div>
            <button
              onClick={() => {
                navigate('/business-analysis');
                setIsOpen(false);
              }}
              className="w-full p-8 bg-[#0A2540] text-white rounded-[2.5rem] text-[14px] font-black uppercase tracking-widest flex justify-between items-center hover:bg-indigo-600 transition-all shadow-2xl group active:scale-95 border-b-4 border-indigo-900"
            >
              <span className="flex items-center gap-4 text-left leading-none">
                <Microscope size={22} className="text-emerald-400" />{' '}
                戦略を深掘りする (14)
              </span>
              <ChevronRight
                size={20}
                className="group-hover:translate-x-3 transition-transform"
              />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="p-8 bg-[#0F172A] text-white rounded-[3.5rem] shadow-[0_40px_80px_rgba(15,23,42,0.5)] hover:scale-110 active:scale-95 transition-all border-4 border-indigo-500/40 group relative ring-[12px] ring-indigo-500/5 text-center leading-none"
        >
          <Bot
            size={48}
            className="group-hover:rotate-12 transition-transform shadow-2xl"
          />
          <div className="absolute -top-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-[6px] border-white animate-pulse"></div>
        </button>
      )}
    </div>
  );
};

// --------------------------------------------------------------------
// III. MAIN KERNEL ROUTING ENGINE
// --------------------------------------------------------------------

export default function App() {
  const location = useLocation();

  useEffect(() => {
    // 物理的整合性テレメトリ
    console.log(
      '%c[StartPass Kernel] V8.0.0-STABLE: Navigation Mesh Integrity Verified.',
      'color: #6366f1; font-weight: bold; background: #0A2540; padding: 12px 24px; border-radius: 8px;'
    );
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <div className="relative min-h-screen bg-[#F8FBFF] selection:bg-indigo-600 selection:text-white text-left">
        <DevModeMenu />
        <PersistentAIAdvisor />

        <Routes>
          {/* --- 1. PUBLIC & AUTH --- */}
          {/* ★修正ポイント: 内部のLandingPageではなく、外部ファイル LP を使用 */}
          <Route path="/" element={<LP />} />

          <Route path="/features" element={<Features />} />
          <Route path="/merits" element={<Merits />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/password-reset" element={<PasswordReset />} />
          <Route path="/legal" element={<Legal />} />

          {/* --- 2. COCKPIT --- */}
          <Route path="/setup" element={<Setup />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/kpi-analysis" element={<KPIAnalysis />} />
          <Route path="/traction-signals" element={<TractionSignals />} />
          <Route path="/calendar" element={<ManagementCalendar />} />
          <Route path="/meeting-agenda" element={<MeetingAgenda />} />
          <Route path="/meeting-detail/:id" element={<MeetingDetail />} />
          <Route path="/tasks" element={<ActionCenter />} />
          <Route path="/issue-detail/:id" element={<IssueDetail />} />
          <Route path="/task-detail/:id" element={<TaskDetail />} />
          <Route path="/calendar-add-event" element={<CalendarAddEvent />} />

          {/* --- 3. STRATEGIC ANALYSIS (14) --- */}
          <Route
            path="/business-analysis"
            element={<BusinessModelAnalysis />}
          />

          {/* --- 4. SYNERGY (特典 ＆ 投資家) --- */}
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/benefit-detail/:id" element={<BenefitDetail />} />
          <Route path="/seminars" element={<Seminars />} />
          <Route path="/media" element={<MediaEvents />} />
          <Route path="/investors" element={<InvestorPortal />} />
          <Route path="/investor-detail/:id" element={<InvestorDetail />} />

          {/* --- 5. INFRASTRUCTURE & MEMBERS --- */}
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/members" element={<Members />} />
          <Route path="/member-detail/:id" element={<MemberDetail />} />
          <Route path="/account-settings" element={<AccountSettings />} />
          <Route path="/billing" element={<Billing />} />

          {/* --- 6. ADMINISTRATIVE --- */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/tenants" element={<AdminTenants />} />
          <Route
            path="/admin/company-detail/:id"
            element={<AdminCompanyDetail />}
          />
          <Route path="/admin/benefits" element={<AdminBenefitAssets />} />
          <Route path="/admin/billing" element={<AdminBillingOps />} />
          <Route path="/admin/seminar-cms" element={<AdminSeminarCms />} />

          {/* --- CATCH-ALL --- */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Suspense>
  );
}
