import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar'; // 1. 共通サイドバーをインポート
import {
  Bell,
  Menu,
  X,
  TrendingUp,
  CheckCircle2,
  Download,
  Shield,
  Zap,
  CreditCard,
  FileText,
} from 'lucide-react';

// --- ヘッダーコンポーネント ---
const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex items-center text-sm text-slate-500">
          <span className="font-medium text-slate-900">Settings</span>
          <span className="mx-2">/</span>
          <span>Billing & Plans</span>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <Link
          to="/notifications"
          className="relative p-2 text-gray-400 hover:text-emerald-600 transition-colors"
        >
          <Bell className="w-5 h-5" />
        </Link>

        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
            YT
          </div>
        </div>
      </div>
    </header>
  );
};

// --- プラン・請求コンテンツ ---

const BillingContent = () => {
  const currentPlan = 'pro';
  const nextBillingDate = '2024/06/01';

  const invoices = [
    { id: 'INV-003', date: '2024/05/01', amount: 32780, status: 'Paid' },
    { id: 'INV-002', date: '2024/04/01', amount: 32780, status: 'Paid' },
    { id: 'INV-001', date: '2024/03/01', amount: 32780, status: 'Paid' },
  ];

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-8 w-full text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            プラン・請求管理
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            現在の契約プラン、支払い方法、請求履歴を確認できます。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左カラム: プラン & 支払い */}
        <div className="lg:col-span-2 space-y-8">
          {/* 現在のプラン */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-10 -mt-10"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Current Plan
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-extrabold text-indigo-600">
                    Pro Plan
                  </span>
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Active
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900">
                  ¥29,800
                  <span className="text-sm font-normal text-slate-500">
                    /月
                  </span>
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  次回請求日: {nextBillingDate}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
              <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" /> 利用中のPro機能
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <li className="text-xs text-slate-600 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  データ連携 (無制限)
                </li>
                <li className="text-xs text-slate-600 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  AI予兆検知アラート
                </li>
                <li className="text-xs text-slate-600 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  TrustPass AIエージェント
                </li>
                <li className="text-xs text-slate-600 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Horizon
                  企業価値算定
                </li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition shadow-sm font-bold">
                プラン変更
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition">
                解約する
              </button>
            </div>
          </div>

          {/* 支払い方法 */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gray-500" />
              支払い方法
            </h3>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl mb-4 bg-gray-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                  <span className="font-bold text-blue-600 italic">VISA</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    •••• •••• •••• 4242
                  </p>
                  <p className="text-xs text-slate-500">有効期限: 12/2025</p>
                </div>
              </div>
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700">
                編集
              </button>
            </div>

            <button className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800">
              <div className="w-4 h-4 rounded-full border border-slate-400 flex items-center justify-center">
                +
              </div>
              新しいカードを追加
            </button>
          </div>
        </div>

        {/* 右カラム: 請求履歴 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 h-full">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-500" />
              請求履歴
            </h3>

            <div className="space-y-4">
              {invoices.map((inv, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer border border-transparent hover:border-gray-100"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {inv.date}
                    </p>
                    <p className="text-xs text-slate-500">
                      {inv.id} • ¥{inv.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded border border-emerald-100">
                      {inv.status}
                    </span>
                    <button className="text-gray-400 hover:text-indigo-600">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="bg-indigo-50 rounded-lg p-3 flex gap-3 items-start">
                <Shield className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-indigo-800">
                  <p className="font-bold mb-1">インボイス対応</p>
                  <p className="opacity-80 leading-relaxed">
                    StartPassの発行する請求書は、インボイス制度に対応しています。
                    <br />
                    登録番号: T1234567890123
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- メインコンポーネント ---
export default function BillingPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* 2. インポートした共通Sidebarを利用 */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <BillingContent />
        </main>
      </div>
    </div>
  );
}
