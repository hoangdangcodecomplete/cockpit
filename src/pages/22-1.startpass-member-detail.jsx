import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Mail,
  ShieldCheck,
  Globe,
  Twitter,
  Linkedin,
  ExternalLink,
  Clock,
  CheckCircle2,
  Award,
  Zap,
  Edit3,
} from 'lucide-react';

export default function MemberDetailPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden text-left">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-slate-50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
            </button>
            <h1 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">
              Member Profile
            </h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-600 transition-all">
            <Edit3 className="w-3.5 h-3.5" /> プロフィールを編集
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* 上部：基本プロフィールカード */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-10 items-center md:items-start text-left">
              <div className="relative">
                <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-2xl">
                  YT
                </div>
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-full border-4 border-white">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                    山田 太郎{' '}
                    <span className="text-sm font-bold text-slate-400 ml-2 italic">
                      Taro Yamada
                    </span>
                  </h2>
                  <p className="text-sm font-black text-indigo-600 uppercase tracking-widest mt-1">
                    CEO & Founder @ StartPass Inc.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Mail className="w-4 h-4" />
                    <span className="text-xs font-bold">
                      yamada@startpass.jp
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Linkedin className="w-4 h-4" />
                    <span className="text-xs font-bold">in/taroyamada</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Globe className="w-4 h-4" />
                    <span className="text-xs font-bold">startpass.jp</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[9px] font-black rounded-lg uppercase border border-slate-200">
                    Admin
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-lg uppercase border border-emerald-100">
                    TrustPass Verified
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 左：個人の信頼・実績（V2への布石） */}
              <div className="space-y-6">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-4">
                  Trust Analytics
                </h3>
                <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 rounded-xl">
                        <Award className="w-5 h-5 text-indigo-600" />
                      </div>
                      <span className="text-xs font-black text-slate-900 uppercase">
                        解決した経営課題
                      </span>
                    </div>
                    <span className="text-xl font-black italic">
                      42{' '}
                      <span className="text-[10px] text-slate-400">Issues</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-50 rounded-xl">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      </div>
                      <span className="text-xs font-black text-slate-900 uppercase">
                        監査承認済みエビデンス
                      </span>
                    </div>
                    <span className="text-xl font-black italic">
                      128{' '}
                      <span className="text-[10px] text-slate-400">Docs</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* 右：最近のアクティビティ */}
              <div className="space-y-6">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-4">
                  Recent Activity
                </h3>
                <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-xl space-y-6">
                  {[
                    {
                      action: '財務シミュレーションを更新',
                      time: '2時間前',
                      icon: Zap,
                    },
                    {
                      action: '経営課題 #ISS-031 を解決済みに変更',
                      time: '5時間前',
                      icon: CheckCircle2,
                    },
                    {
                      action: '11月度 試算表をV2へ同期',
                      time: '1日前',
                      icon: Clock,
                    },
                  ].map((log, i) => (
                    <div key={i} className="flex gap-4 items-start text-left">
                      <div className="mt-1 p-1 bg-white/10 rounded-lg">
                        <log.icon className="w-3 h-3 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-[11px] font-black text-white">
                          {log.action}
                        </p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase">
                          {log.time}
                        </p>
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-3 bg-white/5 border border-white/10 text-slate-400 text-[9px] font-black uppercase rounded-xl hover:bg-white/10 transition-all">
                    全履歴を表示
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
