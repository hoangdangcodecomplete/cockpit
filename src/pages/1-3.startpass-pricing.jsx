import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  X as XIcon,
  Zap,
  Shield,
  TrendingUp,
  BrainCircuit,
  Calendar,
  Database,
  Users,
  ArrowRight,
  HelpCircle,
  Sparkles,
  Lock,
  Menu,
  X,
  CreditCard,
  Search,
  ArrowUpRight,
} from 'lucide-react';

// --- Styles ---
const PricingStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap');
    body { font-family: 'Inter', 'Noto Sans JP', sans-serif; }
    
    .pricing-gradient {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    }
    
    .pro-glow {
      box-shadow: 0 0 40px -10px rgba(79, 70, 229, 0.3);
    }
    
    @keyframes pulse-subtle {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.8; }
    }
    .animate-pulse-subtle { animation: pulse-subtle 3s infinite; }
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
          <Link to="/merits" className="hover:text-emerald-600">
            メリット
          </Link>
          <Link to="/pricing" className="text-emerald-600 font-bold">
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
            className="block text-sm font-medium text-slate-600"
          >
            メリット
          </Link>
          <Link
            to="/pricing"
            className="block text-sm font-medium text-emerald-600"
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

// --- Pricing Card Component ---
const PricingCard = ({ plan, isAnnual }) => {
  const isPro = plan.id === 'pro';

  // 年払いの場合の月額換算ロジック (約2ヶ月分無料)
  // Entry: 10,000 -> 8,333
  // Pro: 29,800 -> 24,833
  const displayPrice = isAnnual
    ? Math.floor((plan.rawPrice * 10) / 12).toLocaleString()
    : plan.rawPrice.toLocaleString();

  return (
    <div
      className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col h-full ${
        isPro
          ? 'pricing-gradient text-white pro-glow border border-indigo-500/30 scale-105 z-10'
          : 'bg-white text-slate-900 border border-slate-200 shadow-lg hover:border-slate-300'
      }`}
    >
      {isPro && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-pulse-subtle">
          <Sparkles className="w-3 h-3" /> Recommended for Growth
        </div>
      )}

      <div className="mb-6">
        <h3
          className={`text-lg font-bold mb-2 ${
            isPro ? 'text-indigo-300' : 'text-slate-500'
          }`}
        >
          {plan.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold">¥{displayPrice}</span>
          <span
            className={`text-sm ${isPro ? 'text-slate-400' : 'text-slate-500'}`}
          >
            /月 (税抜)
          </span>
        </div>
        {isAnnual && (
          <p className="text-xs text-emerald-500 font-bold mt-1">
            年払いで2ヶ月分お得
          </p>
        )}
        <p
          className={`text-sm mt-4 leading-relaxed ${
            isPro ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {plan.desc}
        </p>
      </div>

      <div
        className={`w-full h-px mb-6 ${
          isPro ? 'bg-slate-700' : 'bg-slate-100'
        }`}
      ></div>

      <ul className="space-y-5 mb-8 flex-1">
        {/* Zero Input */}
        <li className="flex items-start gap-3">
          {isPro ? (
            <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <CreditCard className="w-5 h-5 text-slate-400 shrink-0" />
          )}
          <div>
            <span
              className={`font-bold text-sm block ${
                isPro ? 'text-white' : 'text-slate-900'
              }`}
            >
              データ連携 (Zero Input)
            </span>
            <span
              className={`text-xs ${
                isPro ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {isPro
                ? '無制限 (銀行・会計・HR・決済)'
                : '制限あり (メイン口座1つのみ)'}
            </span>
          </div>
        </li>

        {/* Alert */}
        <li className="flex items-start gap-3">
          {isPro ? (
            <BrainCircuit className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
          )}
          <div>
            <span
              className={`font-bold text-sm block ${
                isPro ? 'text-white' : 'text-slate-900'
              }`}
            >
              {isPro ? 'AI予兆検知アラート' : '定型スケジュール通知'}
            </span>
            <span
              className={`text-xs ${
                isPro ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {isPro
                ? '資金ショート・解約増を予測'
                : '税務・労務の期限通知のみ'}
            </span>
          </div>
        </li>

        {/* TrustPass */}
        <li className="flex items-start gap-3">
          {isPro ? (
            <Users className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
          )}
          <div>
            <span
              className={`font-bold text-sm block ${
                isPro ? 'text-white' : 'text-slate-900'
              }`}
            >
              TrustPass (専門家)
            </span>
            <span
              className={`text-xs ${
                isPro ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {isPro ? 'AIエージェントによる即時接続' : 'ディレクトリ検索のみ'}
            </span>
          </div>
        </li>

        {/* Horizon */}
        <li className="flex items-start gap-3">
          {isPro ? (
            <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <Lock className="w-5 h-5 text-slate-300 shrink-0" />
          )}
          <div>
            <span
              className={`font-bold text-sm block ${
                isPro ? 'text-white' : 'text-slate-400'
              }`}
            >
              Horizon (企業価値)
            </span>
            <span
              className={`text-xs ${
                isPro ? 'text-slate-300' : 'text-slate-400'
              }`}
            >
              {isPro ? 'リアルタイム推定バリュエーション' : '閲覧不可'}
            </span>
          </div>
        </li>
      </ul>

      <button
        className={`w-full py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
          isPro
            ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/50 hover:-translate-y-1'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
        }`}
      >
        {isPro ? (
          <span>
            Proプランで始める <ArrowRight className="w-4 h-4 inline" />
          </span>
        ) : (
          'Entryプランを選択'
        )}
      </button>
    </div>
  );
};

// --- Pro Advantage Section ---
const ProValueSection = () => (
  <section className="py-24 bg-white border-t border-slate-100">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm bg-indigo-50 px-3 py-1 rounded-full">
          The Pro Advantage
        </span>
        <h2 className="text-3xl font-bold mt-4 text-slate-900">
          差額 ¥19,800 で手に入る「3つの武器」
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          人を雇うより、圧倒的に安く、速く、確実です。
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Feature 1: Runway */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 group hover:border-indigo-200 transition flex flex-col hover:-translate-y-1 duration-300">
          <div className="h-48 bg-white rounded-xl mb-6 shadow-sm border border-slate-100 relative overflow-hidden flex items-center justify-center">
            {/* Mock UI: Simulation Graph */}
            <div className="absolute inset-0 p-4 opacity-90 flex flex-col justify-end">
              <div className="flex items-end justify-between h-3/4 gap-1">
                {[60, 55, 50, 45, 40, 35, 30].map((h, i) => (
                  <div
                    key={i}
                    className="w-full bg-blue-100 rounded-t-sm relative overflow-hidden"
                  >
                    <div
                      className="absolute bottom-0 w-full bg-blue-500 transition-all duration-1000 group-hover:bg-indigo-500"
                      style={{ height: `${h}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-1 bg-slate-200 rounded relative">
                <div className="absolute left-1/3 w-3 h-3 bg-indigo-600 rounded-full -top-1 shadow animate-pulse"></div>
              </div>
            </div>
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded border border-slate-200 text-[10px] font-bold text-slate-600">
              Runway Simulation
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Runwayシミュレーション
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            「もし採用を2名増やしたら？」未来のキャッシュフローをシミュレーションし、安全な投資判断をサポートします。
          </p>
        </div>

        {/* Feature 2: TrustPass Agent */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 group hover:border-indigo-200 transition flex flex-col hover:-translate-y-1 duration-300">
          <div className="h-48 bg-white rounded-xl mb-6 shadow-sm border border-slate-100 flex flex-col p-4 relative overflow-hidden">
            {/* Mock UI: Chat */}
            <div className="space-y-3 text-xs w-full">
              <div className="bg-slate-100 p-2 rounded-lg rounded-tl-none self-start w-3/4 text-slate-700">
                SaaSに強いCFOを探して。
              </div>
              <div className="bg-indigo-50 text-indigo-800 p-2 rounded-lg rounded-tr-none self-end w-3/4 ml-auto border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                承知しました。実績豊富な3名との面談をセット可能です。
              </div>
              <div className="flex gap-2 justify-end opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"></div>
                <div
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: '0.1s' }}
                ></div>
                <div
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                ></div>
              </div>
            </div>
            <div className="absolute bottom-3 right-3 p-2 bg-indigo-600 rounded-full text-white shadow-lg">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            TrustPass AIエージェント
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            検索の手間はゼロ。AIにチャットで依頼するだけで、最適な専門家やBPOリソースを即座にアサインします。
          </p>
        </div>

        {/* Feature 3: Horizon */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 group hover:border-indigo-200 transition flex flex-col hover:-translate-y-1 duration-300">
          <div className="h-48 bg-slate-900 rounded-xl mb-6 shadow-sm border border-slate-800 flex items-center justify-center relative overflow-hidden">
            {/* Mock UI: Valuation */}
            <div className="text-center z-10">
              <div className="text-[10px] text-slate-400 mb-2 tracking-widest">
                ESTIMATED VALUATION
              </div>
              <div className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                ¥12.5億
              </div>
              <div className="text-xs text-emerald-500 mt-2 flex items-center justify-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-full w-fit mx-auto border border-emerald-500/20">
                <TrendingUp className="w-3 h-3" /> 前月比 +5%
              </div>
            </div>
            {/* Background Chart */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-20">
              <svg
                viewBox="0 0 100 20"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,20 L20,15 L40,18 L60,10 L80,5 L100,0 L100,20 Z"
                  fill="#10B981"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Horizon 企業価値算定
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            日々の経営データから、現在の推定バリュエーションをリアルタイム算出。次の資金調達の武器になります。
          </p>
        </div>
      </div>
    </div>
  </section>
);

// --- FAQ Section ---
const FaqSection = () => (
  <section className="py-20 bg-slate-50">
    <div className="max-w-3xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center mb-12 text-slate-900">
        よくあるご質問
      </h2>
      <div className="space-y-4">
        {[
          {
            q: 'EntryプランからProプランへの変更は可能ですか？',
            a: 'はい、ダッシュボードからいつでも即時にアップグレード可能です。差額は日割り計算されます。',
          },
          {
            q: 'Proプランの「予兆検知」とは具体的に何ですか？',
            a: '銀行口座や会計データの推移から、「このままだと3ヶ月後に資金が尽きる」「広告費のROIが悪化している」といったリスクをAIが自動検知し、通知する機能です。',
          },
          {
            q: 'Horizonの企業価値算定は、VCへの提示に使えますか？',
            a: 'はい、あくまで推定値ですが、トラクション（成長）の証明として多くのスタートアップがピッチ資料に活用しています。',
          },
          {
            q: '無料トライアル期間中に解約した場合、料金はかかりますか？',
            a: 'いいえ、14日間のトライアル期間中に解約すれば、料金は一切発生しません。',
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
          >
            <h4 className="font-bold text-slate-800 mb-2 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <span>{item.q}</span>
            </h4>
            <p className="text-sm text-slate-500 ml-8 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- CTA Section ---
const CtaSection = () => (
  <section className="py-24 bg-white text-center relative overflow-hidden">
    <div
      className="absolute inset-0 bg-slate-50 opacity-50 pointer-events-none"
      style={{
        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    ></div>
    <div className="max-w-2xl mx-auto px-4 relative z-10">
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
        まずは14日間、
        <br />
        Proの威力を体験してください。
      </h2>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/register"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          無料でProプランを試す <ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>
      <p className="text-sm text-slate-400 mt-6 flex items-center justify-center gap-2">
        <Shield className="w-3 h-3" />{' '}
        トライアル期間中は完全無料。いつでもキャンセル可能です。
      </p>
    </div>
  </section>
);

// --- Main Page Component ---
export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      id: 'entry',
      name: 'Entry Plan',
      rawPrice: 10000,
      desc: '最低限のコンプライアンス管理と、コミュニティ参加に。まずはここから。',
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      rawPrice: 29800,
      desc: 'AIによる自動化と経営参謀機能をフル活用。成長を加速させるための完全版。',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <PricingStyles />
      <Header />

      <main>
        {/* Hero & Pricing Table */}
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 text-slate-900">
              フェーズに合わせて選べる、
              <br />
              2つの<span className="text-indigo-600">「経営参謀」</span>。
            </h1>
            <p className="text-slate-500 mb-10 text-lg font-medium">
              Entryで守りを固めるか。Proで攻めに転じるか。
              <br />
              いつでもプラン変更可能です。
            </p>

            {/* Toggle */}
            <div className="inline-flex bg-slate-200 p-1 rounded-full relative mb-12">
              <div
                className={`w-1/2 h-full absolute left-0 top-0 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                  isAnnual ? 'translate-x-full' : 'translate-x-0'
                }`}
                style={{ width: '50%' }}
              ></div>
              <button
                onClick={() => setIsAnnual(false)}
                className={`relative z-10 px-6 py-2 text-sm font-bold rounded-full transition-colors ${
                  !isAnnual ? 'text-slate-900' : 'text-slate-500'
                }`}
              >
                月払い
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`relative z-10 px-6 py-2 text-sm font-bold rounded-full transition-colors flex items-center gap-2 ${
                  isAnnual ? 'text-slate-900' : 'text-slate-500'
                }`}
              >
                年払い{' '}
                <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full">
                  -17%
                </span>
              </button>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto px-4">
              <PricingCard plan={plans[0]} isAnnual={isAnnual} />
              <PricingCard plan={plans[1]} isAnnual={isAnnual} />
            </div>
          </div>
        </section>

        {/* Detailed Sections */}
        <ProValueSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
