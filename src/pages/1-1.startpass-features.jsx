import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Zap,
  Users,
  BarChart3,
  Gift,
  Lock,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileText,
  Cloud,
  BrainCircuit,
  Target,
  Layers,
  ArrowUpRight,
  Check,
  AlertTriangle,
} from 'lucide-react';

const FeatureStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap');
    body { font-family: 'Inter', 'Noto Sans JP', sans-serif; }
    .bg-grid-slate { background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(15 23 42 / 0.04)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e"); }
    .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  `}</style>
);

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 h-16">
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
          <Link to="/features" className="text-emerald-600 font-bold">
            機能
          </Link>
          <Link to="/merits" className="hover:text-emerald-600">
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
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-4 shadow-xl absolute w-full">
          <Link
            to="/features"
            className="block text-sm font-medium text-emerald-600"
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
            className="block text-sm font-medium text-slate-600"
          >
            料金
          </Link>
        </div>
      )}
    </header>
  );
};

// --- Main Content Components ---
const FeaturesHero = () => (
  <section className="pt-32 pb-20 bg-white relative overflow-hidden">
    <div className="absolute inset-0 bg-grid-slate pointer-events-none"></div>
    <div className="max-w-4xl mx-auto px-4 text-center relative z-10 animate-fade-in-up">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold mb-6 border border-slate-200 shadow-sm">
        <Sparkles className="w-3 h-3 text-emerald-500" /> StartPass Cockpit v1.0
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
        経営の「解像度」を、
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
          極限まで高める。
        </span>
      </h1>
      <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
        財務、組織、事業数値。バラバラに散らばった経営データを集約し、AIが意思決定をナビゲートします。
      </p>
    </div>
  </section>
);

const MechanismSection = () => (
  <section className="py-20 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-16">
        入力作業は、もう人間がやる仕事ではありません。
      </h2>
      <div className="grid md:grid-cols-3 gap-8 relative max-w-5xl mx-auto">
        <div className="hidden md:block absolute top-8 left-16 right-16 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-emerald-200 z-0"></div>
        {[
          {
            icon: Cloud,
            title: 'Connect',
            desc: 'APIで銀行・会計・労務データに直接接続。',
            color: 'blue',
          },
          {
            icon: BrainCircuit,
            title: 'Read',
            desc: 'PDFの事業計画書もドラッグ＆ドロップ。',
            color: 'purple',
          },
          {
            icon: BarChart3,
            title: 'Visualize',
            desc: 'データはリアルタイムでグラフ化。',
            color: 'emerald',
          },
        ].map((step, i) => (
          <div
            key={i}
            className="relative z-10 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center"
          >
            <div
              className={`w-16 h-16 mx-auto bg-${step.color}-50 rounded-2xl flex items-center justify-center mb-6 border border-${step.color}-100 shadow-sm bg-white`}
            >
              <step.icon className={`w-8 h-8 text-${step.color}-500`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {step.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BentoGridSection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm bg-emerald-100/50 px-3 py-1 rounded-full">
          The 5 Pillars
        </span>
        <h2 className="text-3xl font-bold text-slate-900 mt-4 mb-6">
          経営の「すべて」を、ひとつのコックピットで。
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[180px]">
        {/* Finance */}
        <div className="md:col-span-2 md:row-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col group hover:border-blue-200 transition-colors">
          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-blue-500" /> Finance
          </h4>
          <div className="flex-1 bg-slate-50 rounded-xl relative overflow-hidden p-4">
            <div className="absolute inset-0 flex items-end justify-between px-6 pb-0 pt-12 gap-2">
              {[40, 50, 45, 60, 55, 70, 65, 80].map((h, i) => (
                <div
                  key={i}
                  className="w-full bg-blue-500 rounded-t-sm"
                  style={{ height: `${h}%`, opacity: 0.4 + i * 0.05 }}
                ></div>
              ))}
            </div>
            <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur border border-slate-200 px-2 py-1 rounded text-[10px] shadow-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>{' '}
              <span className="text-blue-600 font-bold">UPSIDER速報</span>{' '}
              反映済
            </div>
          </div>
        </div>
        {/* SaaS */}
        <div className="md:col-span-1 md:row-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col group hover:border-cyan-200 transition-colors">
          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-cyan-500" /> SaaS Metrics
          </h4>
          <div className="flex-1 bg-slate-50 rounded-xl p-4 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-800 mb-1">0.8%</div>
              <div className="text-xs text-slate-500">Churn Rate</div>
            </div>
          </div>
        </div>
        {/* Org */}
        <div className="md:col-span-1 md:row-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col group hover:border-purple-200 transition-colors">
          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-purple-500" /> Organization
          </h4>
          <div className="flex-1 bg-slate-50 rounded-xl p-4 flex flex-col justify-center gap-4">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">従業員数</span>
              <span className="font-bold text-slate-900">18名</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full w-[60%]"></div>
            </div>
            <div className="p-2 bg-amber-50 border border-amber-100 rounded-lg text-[10px] text-amber-800 flex items-center gap-2">
              <AlertTriangle className="w-3 h-3 text-amber-600" /> 36協定リスク:
              2名
            </div>
          </div>
        </div>
        {/* Marketing */}
        <div className="md:col-span-1 md:row-span-1 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-orange-500" /> Marketing
          </h4>
          <div className="text-center mt-4">
            <div className="text-3xl font-extrabold text-orange-500">3.5x</div>
            <div className="text-xs text-slate-400">LTV / CAC</div>
          </div>
        </div>
        {/* Strategy */}
        <div className="md:col-span-1 md:row-span-1 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-pink-500" /> Strategy
          </h4>
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span>Act</span>
              <span className="font-bold text-pink-600">92%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full">
              <div className="bg-pink-500 h-full w-[92%]"></div>
            </div>
          </div>
        </div>
        {/* CTA */}
        <div className="md:col-span-2 md:row-span-1 bg-slate-900 rounded-3xl p-6 flex items-center justify-between group cursor-pointer overflow-hidden relative shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900"></div>
          <div className="relative z-10">
            <h4 className="text-white font-bold text-lg mb-1">
              デモ画面を体験する
            </h4>
            <p className="text-slate-400 text-xs">
              実際のデータで操作感を試せます。
            </p>
          </div>
          <div className="relative z-10 bg-white/10 p-3 rounded-full">
            <ArrowRight className="text-white w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-950 py-12 text-slate-400 text-sm border-t border-slate-900 text-center">
    <div className="max-w-7xl mx-auto px-4">
      &copy; {new Date().getFullYear()} StartPass, Inc.
    </div>
  </footer>
);

export default function FeaturesPage() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white">
      <FeatureStyles />
      <Header />
      <main>
        <FeaturesHero />
        <MechanismSection />
        <BentoGridSection />
      </main>
      <Footer />
    </div>
  );
}
