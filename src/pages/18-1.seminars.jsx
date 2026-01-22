import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Video, Menu, Search, PlayCircle, Clock, Tag } from 'lucide-react';

const SEMINARS = [
  {
    id: 1,
    category: 'Finance',
    title: 'シリーズAに向けた資本政策の勘所とバリュエーション設計',
    description: 'スタートアップが直面する資金調達の壁をどう乗り越えるか。',
    date: '2025/11/05',
    thumbnail:
      'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
  },
  {
    id: 2,
    category: 'Growth',
    title: 'PMF後のT2D3達成に向けたユニットエコノミクスの最適化',
    description: 'LTV/CACをコントロールし、再現性のある成長曲線を描く手法。',
    date: '2025/10/23',
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    id: 3,
    category: 'Organization',
    title: 'MVV浸透とカルチャーデックによる自律型組織の構築',
    description: '急拡大する組織において、共通言語をどう作り維持するか。',
    date: '2025/07/17',
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
];

export default function SeminarsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 bg-slate-100 rounded-xl"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
                <Video className="w-5 h-5 text-emerald-400" />
              </div>
              <h1 className="text-lg font-black tracking-tighter text-slate-900 uppercase">
                Management Seminar
              </h1>
            </div>
          </div>
          <div className="hidden md:flex items-center bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 w-80">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="ナレッジを検索"
              className="bg-transparent text-sm outline-none w-full font-medium"
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-[1200px] mx-auto text-left">
            <div className="flex items-center gap-4 mb-10 border-l-4 border-emerald-500 pl-6">
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic">
                LATEST SEMINARS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SEMINARS.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-5 shadow-sm group-hover:shadow-2xl transition-all duration-300">
                    <img
                      src={item.thumbnail}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent" />
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-lg">
                      <PlayCircle className="w-8 h-8 text-slate-900" />
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="flex items-center gap-2 mb-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                      <Tag className="w-3 h-3" /> {item.category}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-3 group-hover:text-emerald-500 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
