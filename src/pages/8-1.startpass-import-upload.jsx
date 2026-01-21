import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  Loader2,
  FileText,
  AlertCircle,
  Sparkles,
  Bot,
  BrainCircuit,
  ArrowRight,
} from 'lucide-react';

// --- プログレスステップ定義 ---
const ANALYSIS_STEPS = [
  { id: 1, label: 'ファイルをセキュアにアップロード中...', icon: UploadCloud },
  {
    id: 2,
    label: '構造解析: ヘッダーとデータ列を特定中...',
    icon: FileSpreadsheet,
  },
  {
    id: 3,
    label: 'AI Semantic Mapping: 独自用語を標準KPIへ翻訳中...',
    icon: BrainCircuit,
  },
  {
    id: 4,
    label: '解析完了。マッピング候補を生成しました。',
    icon: CheckCircle2,
  },
];

export default function ImportUploadPage() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, analyzing, complete
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState([]);

  // ログ追加ヘルパー
  const addLog = (msg) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // ファイルドロップハンドラ
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (
      droppedFile &&
      (droppedFile.name.endsWith('.xlsx') || droppedFile.name.endsWith('.csv'))
    ) {
      setFile(droppedFile);
    } else {
      alert('ExcelまたはCSVファイルのみアップロード可能です。');
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  // アップロード＆解析シミュレーション
  const startUploadProcess = () => {
    if (!file) return;
    setUploadStatus('uploading');
    setCurrentStep(1);
    addLog(
      `Upload started: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`
    );

    // Step 1: Uploading
    setTimeout(() => {
      setCurrentStep(2);
      addLog('Server received file. Initiating structural parser...');

      // Step 2: Parsing
      setTimeout(() => {
        setCurrentStep(3);
        addLog('Identifying dimension: Time-series detected in Row 8.');
        addLog('Detected labels: "新規CMRR", "チャーンCMRR", "Burn Rate"...');

        // Step 3: AI Analysis
        setTimeout(() => {
          setCurrentStep(4);
          setUploadStatus('complete');
          addLog('AI Mapping complete. Redirecting to confirmation...');
        }, 2500);
      }, 2000);
    }, 1500);
  };

  // 解析完了後の遷移
  useEffect(() => {
    if (uploadStatus === 'complete') {
      const timer = setTimeout(() => {
        // 次の画面へ遷移 (importIdはダミー)
        navigate('/settings/integrations/import/mapping/IMP-20260105-001');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [uploadStatus, navigate]);

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative selection:bg-indigo-600">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative text-left">
        {/* --- Header --- */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/settings/integrations')}
              className="p-2 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-200"
            >
              <ArrowLeft size={18} className="text-slate-500" />
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg text-white shadow-lg">
                <Sparkles size={18} />
              </div>
              <div className="text-left leading-none">
                <h1 className="text-sm font-black tracking-widest text-slate-900 uppercase italic">
                  Smart Import <span className="text-indigo-500">Beta</span>
                </h1>
                <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">
                  AI-Powered Spreadsheet Ingestion
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* --- Main Content --- */}
        <main className="flex-1 overflow-y-auto p-12 scrollbar-hide relative">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                Bring Your Own Data.
              </h2>
              <p className="text-slate-500 font-bold max-w-2xl mx-auto leading-relaxed">
                独自のExcelやCSVをアップロードしてください。
                <br />
                StartPassのAIが構造を解析し、KPIマスターデータベースへ自動的にマッピングします。
              </p>
            </div>

            {/* Upload Area */}
            <div
              className={`
                relative rounded-[3rem] border-4 border-dashed transition-all duration-300 p-20 text-center group cursor-pointer
                ${
                  isDragging
                    ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]'
                    : file
                    ? 'border-emerald-400 bg-emerald-50/30'
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-white bg-slate-50'
                }
              `}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <input
                id="fileInput"
                type="file"
                className="hidden"
                accept=".xlsx,.csv"
                onChange={(e) => setFile(e.target.files[0])}
              />

              <div className="flex flex-col items-center gap-6 relative z-10">
                {file ? (
                  <>
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-emerald-500 animate-bounce">
                      <FileSpreadsheet size={48} />
                    </div>
                    <div>
                      <p className="text-xl font-black text-slate-900">
                        {file.name}
                      </p>
                      <p className="text-sm font-bold text-slate-400 mt-2">
                        {(file.size / 1024).toFixed(1)} KB • Ready to analyze
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
                      <UploadCloud size={48} />
                    </div>
                    <div>
                      <p className="text-xl font-black text-slate-900">
                        Drag & Drop file here
                      </p>
                      <p className="text-sm font-bold text-slate-400 mt-2 uppercase tracking-widest">
                        or click to browse (.xlsx, .csv)
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Action Footer */}
            <div className="flex justify-center">
              <button
                onClick={startUploadProcess}
                disabled={!file || uploadStatus !== 'idle'}
                className={`
                  px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl flex items-center gap-4 transition-all
                  ${
                    !file || uploadStatus !== 'idle'
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-slate-900 text-white hover:bg-indigo-600 hover:scale-105 active:scale-95'
                  }
                `}
              >
                {uploadStatus === 'idle' ? (
                  <>
                    AI 解析を開始する <ArrowRight size={20} />
                  </>
                ) : (
                  <>
                    Processing... <Loader2 size={20} className="animate-spin" />
                  </>
                )}
              </button>
            </div>

            {/* Supported Formats */}
            <div className="flex justify-center gap-8 opacity-50">
              <div className="flex items-center gap-2">
                <FileSpreadsheet size={16} className="text-emerald-600" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Excel (.xlsx)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-slate-600" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  CSV (UTF-8)
                </span>
              </div>
            </div>
          </div>
        </main>

        {/* --- Analysis Overlay Modal (Simulated) --- */}
        {uploadStatus !== 'idle' && (
          <div className="absolute inset-0 z-50 bg-[#051525]/90 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in duration-500">
            <div className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
              {/* Background Effects */}
              <div className="absolute top-0 right-0 p-12 opacity-10 animate-spin-slow">
                <BrainCircuit size={300} className="text-indigo-500" />
              </div>

              <div className="relative z-10 space-y-10">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-indigo-600 rounded-2xl text-white shadow-lg animate-pulse">
                    <Bot size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">
                      AI Semantic Analysis
                    </h3>
                    <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mt-1">
                      Interpreting your business logic...
                    </p>
                  </div>
                </div>

                {/* Progress Steps */}
                <div className="space-y-6">
                  {ANALYSIS_STEPS.map((step) => {
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id;
                    const isPending = currentStep < step.id;

                    return (
                      <div
                        key={step.id}
                        className={`flex items-center gap-4 transition-all duration-500 ${
                          isPending ? 'opacity-30' : 'opacity-100'
                        }`}
                      >
                        <div
                          className={`
                          w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0
                          ${
                            isCompleted
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : isActive
                              ? 'bg-indigo-600 border-indigo-500 text-white animate-pulse'
                              : 'border-slate-700 text-slate-500'
                          }
                        `}
                        >
                          {isCompleted ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            <step.icon size={18} />
                          )}
                        </div>
                        <span
                          className={`text-sm font-bold ${
                            isActive
                              ? 'text-white'
                              : isCompleted
                              ? 'text-emerald-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Terminal Logs */}
                <div className="h-32 bg-black/50 rounded-2xl p-4 font-mono text-[10px] text-emerald-400/80 overflow-y-auto border border-white/5 space-y-1">
                  {logs.map((log, i) => (
                    <div key={i} className="truncate">
                      {log}
                    </div>
                  ))}
                  <div className="animate-pulse">_</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
