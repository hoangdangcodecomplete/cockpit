import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Clock,
  Zap,
  Users,
  AlertTriangle,
  CheckCircle2,
  Menu,
  X,
  Calculator,
  Lock,
  Search,
  ArrowUpRight,
  FileBarChart,
} from 'lucide-react';

// --- Styles & Animations ---
const MeritStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap');
    body { font-family: 'Inter', 'Noto Sans JP', sans-serif; transition: background-color 0.8s ease; }
    
    .animate-float { animation: float 6s ease-in-out infinite; }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
    
    .animate-pulse-slow { animation: pulse-slow 4s infinite; }
    @keyframes pulse-slow {
      0%, 100% { opacity: 0.6; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.05); }
    }

    .bg-grid-pattern {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgba(0,0,0,0.05)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
    }
    .dark-pattern {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgba(255,255,255,0.05)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
    }
  `}</style>
);

// --- Header (Shared Component) ---
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex justify-between items-center">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl text-slate-900"
        >
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          StartPass <span className="text-emerald-600">Cockpit</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <Link to="/features" className="hover:text-emerald-600">
            機能
          </Link>
          <Link to="/merits" className="text-emerald-600 font-bold">
            メリット
          </Link>
          <Link to="/pricing" className="hover:text-emerald-600">
            料金
          </Link>
        </nav>
        <div className="flex gap-3">
          <Link to="/login" className="text-sm font-bold text-slate-900 py-2">
            ログイン
          </Link>
          <Link
            to="/register"
            className="bg-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-full hover:bg-emerald-700 transition shadow-sm"
          >
            無料で始める
          </Link>
        </div>
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-4 shadow-xl absolute w-full">
          <Link
            to="/features"
            className="block text-sm font-medium text-slate-600"
          >
            機能
          </Link>
          <Link
            to="/merits"
            className="block text-sm font-medium text-emerald-600"
          >
            メリット
          </Link>
          <Link
            to="/pricing"
            className="block text-sm font-medium text-slate-600"
          >
            料金
          </Link>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <Link
              to="/login"
              className="block text-center text-sm font-bold text-slate-900 py-2"
            >
              ログイン
            </Link>
            <Link
              to="/register"
              className="block text-center bg-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-lg"
            >
              無料で始める
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

// --- Footer (Shared Component) ---
const Footer = () => (
  <footer className="bg-slate-950 py-12 text-slate-400 text-sm border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="bg-slate-800 p-1.5 rounded text-white">
          <TrendingUp className="w-4 h-4" />
        </div>
        <span className="font-bold text-lg text-white">StartPass</span>
      </div>
      <div className="flex gap-6">
        <Link to="/features" className="hover:text-white transition">
          機能
        </Link>
        <Link to="/merits" className="hover:text-white transition">
          メリット
        </Link>
        <Link to="/pricing" className="hover:text-white transition">
          料金
        </Link>
        <Link to="/legal/terms" className="hover:text-white transition">
          利用規約
        </Link>
      </div>
      <div className="text-xs text-slate-600">
        &copy; {new Date().getFullYear()} StartPass, Inc.
      </div>
    </div>
  </footer>
);

// --- ① Hero: Survival Rate ---
const MeritsHero = () => (
  <section className="relative pt-32 pb-24 bg-slate-900 text-white overflow-hidden">
    <div className="absolute inset-0 dark-pattern opacity-20 pointer-events-none"></div>
    {/* Abstract Waves */}
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/50 to-transparent pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-emerald-400 text-xs font-bold mb-8 animate-pulse-slow shadow-[0_0_15px_rgba(16,185,129,0.3)]">
        <ShieldCheck className="w-4 h-4" /> StartPass Survival Program
      </div>
      <h1 className="text-4xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
        孤独な戦いを、
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          チーム戦へ。
        </span>
      </h1>
      <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
        資金、時間、知見。リソースが限られたスタートアップに、
        <br className="hidden md:block" />
        大企業並みの「武器」と「参謀」を提供し、生存確率を最大化します。
      </p>

      {/* Visual: The Ship & Shield */}
      <div className="relative w-full max-w-3xl mx-auto h-64 md:h-80 mt-8 perspective-1000">
        {/* Shield Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>

        {/* Central Core (StartPass) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-slate-800 rounded-3xl border border-slate-600 flex items-center justify-center shadow-2xl z-20 animate-float">
          <TrendingUp className="w-16 h-16 text-emerald-500" />
        </div>

        {/* Orbiting Elements (User Benefits) */}
        <div
          className="absolute top-1/4 left-[15%] bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20 text-xs font-bold animate-float shadow-lg"
          style={{ animationDelay: '1s' }}
        >
          💰 Cash Runway
        </div>
        <div
          className="absolute bottom-1/4 right-[15%] bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20 text-xs font-bold animate-float shadow-lg"
          style={{ animationDelay: '2s' }}
        >
          ⏳ CEO Time
        </div>
        <div
          className="absolute top-1/3 right-10 bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20 text-xs font-bold animate-float shadow-lg"
          style={{ animationDelay: '3s' }}
        >
          🛡️ Risk Alert
        </div>
      </div>
    </div>
  </section>
);

// --- ② ROI Calculator (Money) ---
const ROICalculatorSection = () => {
  const [cloudCost, setCloudCost] = useState(1000); // USD
  const [useNotion, setUseNotion] = useState(true);
  const [useHubSpot, setUseHubSpot] = useState(true);
  const [useStripe, setUseStripe] = useState(true);

  // 簡易計算ロジック (年額換算)
  const awsSaving = Math.min(cloudCost * 12, 5000) * 150; // 最大$5,000分, 150円/$
  const notionSaving = useNotion ? 10 * 10 * 6 * 150 : 0; // 10users * $10 * 6mo * 150円
  const hubspotSaving = useHubSpot ? 20000 * 0.9 * 12 : 0; // 月2万の90%OFF * 12mo
  const stripeSaving = useStripe ? 120000 : 0; // 仮の年間削減期待値

  const totalSaving = Math.floor(
    awsSaving + notionSaving + hubspotSaving + stripeSaving
  );
  const monthlyCost = 29800;
  const yearlyCost = monthlyCost * 12;
  const roi = Math.floor(((totalSaving - yearlyCost) / yearlyCost) * 100);

  return (
    <section className="py-24 bg-amber-50 border-y border-amber-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 font-bold tracking-wider uppercase text-sm bg-amber-100 px-3 py-1 rounded-full">
              Benefit 1: Money
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-amber-950 mt-4 mb-6 leading-tight">
              固定費を下げ、
              <br />
              ランウェイを延ばす。
            </h2>
            <p className="text-amber-900/70 text-lg mb-8 leading-relaxed font-medium">
              StartPassは、導入初日から黒字化します。
              <br />
              AWS、Notion、HubSpot...
              スタートアップ必須ツールの特典だけで、月額料金の数倍〜数十倍のROIが確定します。
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-amber-100">
                <CheckCircle2 className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <span className="text-amber-900 font-bold">
                  AWS Activate $5,000 クレジット
                </span>
              </li>
              <li className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-amber-100">
                <CheckCircle2 className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <span className="text-amber-900 font-bold">
                  Notion Plus 6ヶ月無料 (AI含む)
                </span>
              </li>
              <li className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-amber-100">
                <CheckCircle2 className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <span className="text-amber-900 font-bold">
                  HubSpot 最大90% OFF
                </span>
              </li>
            </ul>
          </div>

          {/* Calculator UI */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-amber-100 relative overflow-hidden transform transition hover:scale-[1.01] duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-full -mr-10 -mt-10 opacity-50 pointer-events-none"></div>

            <div className="flex items-center gap-2 mb-8 text-amber-600 font-bold border-b border-amber-100 pb-4">
              <Calculator className="w-6 h-6" /> ROI Simulator
            </div>

            <div className="space-y-8">
              <div>
                <label className="flex justify-between text-sm font-bold text-slate-700 mb-3">
                  <span>現在のクラウド利用額 (月額)</span>
                  <span className="text-amber-600">
                    ${cloudCost.toLocaleString()}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={cloudCost}
                  onChange={(e) => setCloudCost(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>$0</span>
                  <span>$5,000+</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-700">
                  利用予定ツール:
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <label
                    className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl transition-all ${
                      useNotion
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={useNotion}
                      onChange={(e) => setUseNotion(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 w-5 h-5"
                    />
                    <span className="text-sm font-bold text-slate-700">
                      Notion (10名想定)
                    </span>
                  </label>
                  <label
                    className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl transition-all ${
                      useHubSpot
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={useHubSpot}
                      onChange={(e) => setUseHubSpot(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 w-5 h-5"
                    />
                    <span className="text-sm font-bold text-slate-700">
                      HubSpot (Marketing Pro)
                    </span>
                  </label>
                  <label
                    className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl transition-all ${
                      useStripe
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={useStripe}
                      onChange={(e) => setUseStripe(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 w-5 h-5"
                    />
                    <span className="text-sm font-bold text-slate-700">
                      Stripe (決済手数料割引)
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t-2 border-amber-100 bg-amber-50/50 -mx-8 -mb-8 px-8 pb-8 mt-4">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-bold text-slate-500">
                    年間削減期待額
                  </span>
                  <span className="text-4xl font-extrabold text-amber-600 tracking-tight">
                    ¥{totalSaving.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-white px-4 py-2 rounded-lg border border-amber-200 shadow-sm">
                  <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    Estimated ROI
                  </span>
                  <span className="text-xl font-bold text-emerald-600">
                    {roi > 0 ? `+${roi.toLocaleString()}%` : '---'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ③ Time Benefit (Time) ---
const TimeBenefitSection = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Visual: Sandglass Metaphor */}
        <div className="order-2 md:order-1 relative flex justify-center">
          <div className="w-80 h-80 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 relative shadow-2xl">
            <div className="absolute inset-0 bg-blue-500/5 rounded-full animate-pulse-slow"></div>
            <div className="text-center z-10">
              <Clock className="w-24 h-24 text-blue-500 mx-auto mb-6" />
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-slate-400 line-through decoration-red-400">
                    20h
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">
                    Before
                  </div>
                </div>
                <ArrowRight className="w-8 h-8 text-blue-500 animate-pulse" />
                <div className="text-center">
                  <div className="text-5xl font-extrabold text-slate-900">
                    0h
                  </div>
                  <div className="text-[10px] text-blue-600 font-bold uppercase">
                    After
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4 font-medium bg-slate-100 py-1 px-3 rounded-full inline-block">
                Monthly Workload
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm bg-blue-50 px-3 py-1 rounded-full">
            Benefit 2: Time
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            CEOの時給を、
            <br />
            入力作業に使わないでください。
          </h2>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed font-medium">
            API連携による「Zero Input」が、あなたをExcel地獄から解放します。
            <br />
            予実管理、レポート作成、KPI分析。これらはすべて、AIがバックグラウンドで処理します。
          </p>

          <div className="space-y-4">
            <div className="flex gap-4 items-start p-4 rounded-xl border border-transparent hover:bg-red-50 hover:border-red-100 transition-colors group">
              <div className="bg-slate-100 p-2.5 rounded-lg text-slate-400 group-hover:bg-red-100 group-hover:text-red-500 transition-colors">
                <X className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">
                  Before: 月末の憂鬱
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  領収書かき集め、Excel入力、予実ズレの原因調査...
                  (平均20時間/月)
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-4 rounded-xl border border-transparent bg-blue-50/50 border-blue-100">
              <div className="bg-blue-100 p-2.5 rounded-lg text-blue-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">
                  After: 創造的な時間
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  ログインするだけ。常に最新の経営状態が可視化されている。(作業0分)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- ④ Risk & Credit (Insight) ---
const InsightSection = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden border-y border-slate-200">
    <div className="max-w-6xl mx-auto px-4 text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
        「気づいた時には手遅れ」を
        <br />
        ゼロにする。
      </h2>
      <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">
        人間なら見逃す微細な数字の変化（解約率の微増、広告単価の上昇）をAIが常時監視。
        <br />
        あなたの会社専属のリスク管理チームとして機能します。
      </p>
    </div>

    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 px-4">
      {/* Risk Alert Card */}
      <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-red-500 relative overflow-hidden group hover:-translate-y-1 transition duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-8 -mt-8"></div>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-100 p-3 rounded-full shadow-sm">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Early Warning</h3>
        </div>
        <div className="bg-red-50 p-4 rounded-xl border border-red-100 mb-6">
          <p className="text-red-800 text-sm font-bold leading-relaxed flex items-start gap-2">
            <span className="mt-1">⚠️</span>
            「現在の採用ペースを維持すると、12月に資金ショートする可能性があります。」
          </p>
        </div>
        <div className="flex justify-between items-center text-xs font-mono bg-slate-50 p-3 rounded-lg">
          <span className="text-slate-500">Cash Runway</span>
          <span className="text-red-600 font-bold bg-red-100 px-2 py-0.5 rounded">
            3.2 months (Critical)
          </span>
        </div>
      </div>

      {/* Credit Asset Card */}
      <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-blue-500 relative overflow-hidden group hover:-translate-y-1 transition duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8"></div>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-3 rounded-full shadow-sm">
            <Lock className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Future Credit</h3>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
          <p className="text-blue-900 text-sm font-bold leading-relaxed flex items-start gap-2">
            <span className="mt-1">💎</span>
            「StartPassで正しくデータを管理し続けた事実が、最強の信用証明になります。」
          </p>
        </div>
        <div className="flex justify-between items-center text-xs font-mono bg-slate-50 p-3 rounded-lg">
          <span className="text-slate-500">Trust Score</span>
          <span className="text-blue-600 font-bold bg-blue-100 px-2 py-0.5 rounded flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> A (High)
          </span>
        </div>
      </div>
    </div>
  </section>
);

// --- ⑤ Comparison (Before/After) ---
const ComparisonSection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">
        劇的な変化を、その手に。
      </h2>

      <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
        {/* Before */}
        <div className="bg-slate-100 p-8 md:p-12 border-b md:border-b-0 md:border-r border-slate-200">
          <h3 className="text-xl font-bold text-slate-500 mb-8 flex items-center gap-2">
            <div className="p-1 bg-slate-200 rounded">
              <X className="w-5 h-5" />
            </div>{' '}
            Before StartPass
          </h3>
          <ul className="space-y-8">
            <li className="flex gap-4 text-slate-500">
              <FileBarChart className="w-6 h-6 flex-shrink-0 opacity-50" />
              <div>
                <strong className="block text-slate-700 text-lg mb-1">
                  データ管理
                </strong>
                <span className="text-sm leading-relaxed">
                  バラバラのSaaSとExcelを行き来し、
                  <br />
                  どれが最新かわからない。
                </span>
              </div>
            </li>
            <li className="flex gap-4 text-slate-500">
              <Search className="w-6 h-6 flex-shrink-0 opacity-50" />
              <div>
                <strong className="block text-slate-700 text-lg mb-1">
                  意思決定
                </strong>
                <span className="text-sm leading-relaxed">
                  「勘」と「度胸」と
                  <br />
                  「なんとなくの残高」頼み。
                </span>
              </div>
            </li>
            <li className="flex gap-4 text-slate-500">
              <Lock className="w-6 h-6 flex-shrink-0 opacity-50" />
              <div>
                <strong className="block text-slate-700 text-lg mb-1">
                  精神状態
                </strong>
                <span className="text-sm leading-relaxed">
                  常に見落としがないか不安で、
                  <br />
                  孤独を感じている。
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* After */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <h3 className="text-xl font-bold text-emerald-700 mb-8 flex items-center gap-2">
            <div className="p-1 bg-emerald-100 rounded">
              <CheckCircle2 className="w-5 h-5" />
            </div>{' '}
            After StartPass
          </h3>
          <ul className="space-y-8 relative z-10">
            <li className="flex gap-4 text-emerald-800">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-emerald-100 h-fit">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <strong className="block text-emerald-900 text-lg mb-1">
                  データ管理
                </strong>
                <span className="text-sm font-medium leading-relaxed">
                  Single Source of Truth。
                  <br />
                  一画面ですべてが完結。
                </span>
              </div>
            </li>
            <li className="flex gap-4 text-emerald-800">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-emerald-100 h-fit">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <strong className="block text-emerald-900 text-lg mb-1">
                  意思決定
                </strong>
                <span className="text-sm font-medium leading-relaxed">
                  AIによる「根拠」ある
                  <br />
                  データドリブン経営。
                </span>
              </div>
            </li>
            <li className="flex gap-4 text-emerald-800">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-emerald-100 h-fit">
                <Users className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <strong className="block text-emerald-900 text-lg mb-1">
                  精神状態
                </strong>
                <span className="text-sm font-medium leading-relaxed">
                  AIと専門家が監視してくれる
                  <br />
                  「安心感」と「余裕」。
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// --- ⑥ CTA ---
const CtaSection = () => (
  <section className="py-24 bg-slate-900 text-white text-center relative overflow-hidden">
    <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
    <div className="max-w-3xl mx-auto px-4 relative z-10">
      <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
        今すぐ、
        <br />
        生存確率を上げる。
      </h2>
      <p className="text-slate-400 mb-10 text-lg font-medium">
        14日間の無料トライアルで、
        <br />
        まずは『特典』の威力を体験してください。
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/register"
          className="w-full sm:w-auto px-10 py-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xl font-bold rounded-full transition shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2 hover:-translate-y-1"
        >
          無料でアカウント作成 <ArrowUpRight className="w-6 h-6" />
        </Link>
      </div>
      <p className="text-slate-500 text-sm mt-6 flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4" /> クレジットカード登録不要 /
        3分でセットアップ完了
      </p>
    </div>
  </section>
);

// --- Main Page ---
export default function MeritsPage() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white">
      <MeritStyles />
      <Header />
      <main>
        <MeritsHero />
        <ROICalculatorSection />
        <TimeBenefitSection />
        <InsightSection />
        <ComparisonSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
