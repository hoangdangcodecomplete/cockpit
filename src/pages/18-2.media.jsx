import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import {
  Newspaper,
  Menu,
  ArrowRight,
  MessageCircle,
  Twitter,
  Calendar,
  Sparkles,
} from 'lucide-react';

export default function MediaPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const ARTICLES = [
    {
      id: 1,
      tag: 'Management',
      title: '組織が急拡大する時期にCEOが手放すべき「3つの権限」',
      date: '2025年12月16日 08:00',
      image:
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
    },
    {
      id: 2,
      tag: 'Finance',
      title:
        'バーンレートを抑えつつプロダクトの質を担保する外注・パートナー活用術',
      date: '2025年12月11日 08:00',
      image:
        'https://images.unsplash.com/photo-1553484771-047a44eee27b?w=800&q=80',
    },
    {
      id: 3,
      tag: 'PR',
      title: '採用広報を「資産」に変える、継続的な発信体制の作り方',
      date: '2025年12月4日 08:00',
      image:
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
    },
  ];

  return (
    <div className="flex h-screen bg-white font-sans text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="px-8 h-20 flex items-center justify-between border-b border-slate-100 bg-white sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-emerald-400" />
              </div>
              <h1 className="text-xl font-black italic tracking-tighter uppercase">
                Management Hack Knowledge
              </h1>
            </div>
          </div>
          <div className="flex gap-4">
            {['カイシャ', 'ハタラキカタ', 'ナカマ'].map((label) => (
              <button
                key={label}
                className="hidden md:block text-[10px] font-black text-slate-400 hover:text-emerald-500 tracking-widest uppercase transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          {/* 1. Event & Meetup Section (最上位配置) */}
          <section className="bg-slate-900 py-16 px-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
            <div className="max-w-[1000px] mx-auto text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase mb-8 tracking-[0.2em]">
                <Calendar className="w-3 h-3" /> Event & Meetup
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-10 tracking-tighter italic">
                経営者の知見が交差する、
                <br />
                オフライン・コミュニティ。
              </h2>
              <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-10 py-4 rounded-2xl font-black flex items-center gap-4 mx-auto transition-all shadow-xl shadow-emerald-500/20 group uppercase text-sm tracking-widest">
                Latest Event Reports
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 max-w-4xl mx-auto">
                <button className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-6 text-left">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-lg font-black text-white">Feedback</p>
                      <p className="text-[10px] font-bold text-slate-500">
                        運営への感想・要望
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-700 group-hover:text-emerald-400" />
                </button>
                <button className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-6 text-left">
                    <Twitter className="w-12 h-12 text-emerald-400 p-2 bg-emerald-500/20 rounded-2xl" />
                    <div>
                      <p className="text-lg font-black text-white">
                        Join Community
                      </p>
                      <p className="text-[10px] font-bold text-slate-500">
                        最新情報をフォロー
                      </p>
                    </div>
                  </div>
                  <div className="bg-emerald-500 text-slate-900 px-5 py-2 rounded-xl text-[10px] font-black uppercase">
                    Follow
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* 2. Recent Articles Grid */}
          <div className="max-w-[1200px] mx-auto py-20 px-8 text-left">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-2 h-10 bg-slate-900 rounded-full"></div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">
                Management Hack Knowledge
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {ARTICLES.map((post, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-slate-100 mb-6 border border-slate-100 shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                    <img
                      src={post.img || post.image}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="px-2">
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em] mb-3 block">
                      {post.tag}
                    </span>
                    <h3 className="text-xl font-bold leading-tight text-slate-900 group-hover:text-emerald-500 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-medium mt-4">
                      {post.date}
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
