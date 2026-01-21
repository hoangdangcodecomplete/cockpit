import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  ArrowRight,
  Database,
  Table,
  Check,
  AlertTriangle,
  HelpCircle,
  Save,
  RotateCcw,
  LayoutTemplate,
  Calendar,
  ChevronDown,
  ArrowDownRight, // ← ここを追加しました（インポート漏れ修正）
} from 'lucide-react';

// --- Mock Data: AI解析結果 ---
const MOCK_AI_ANALYSIS = {
  fileName: '事業KPI＆財務KPI_マスタ.xlsx',
  headerRow: 8,
  dateOrientation: 'column', // 'column' = 横持ち(列に日付), 'row' = 縦持ち
  detectedItems: [
    {
      id: 1,
      source: '新規CMRR',
      sample: '¥103,334',
      predicted: 'mrr_new',
      confidence: 0.98,
    },
    {
      id: 2,
      source: 'チャーンCMRR',
      sample: '¥6,578',
      predicted: 'mrr_churn',
      confidence: 0.92,
    },
    {
      id: 3,
      source: '総売上 (Total)',
      sample: '¥18,400,500',
      predicted: 'revenue_total',
      confidence: 0.99,
    },
    {
      id: 4,
      source: '広告宣伝費',
      sample: '¥1,200,000',
      predicted: 'cost_ads',
      confidence: 0.88,
    },
    {
      id: 5,
      source: 'ユニークユーザー数',
      sample: '1,240',
      predicted: 'kpi_uu',
      confidence: 0.75,
    },
    {
      id: 6,
      source: '予備項目_A',
      sample: 'Memo_01',
      predicted: 'ignore',
      confidence: 0.2,
    }, // Low confidence
    {
      id: 7,
      source: '不明な係数',
      sample: '0.05',
      predicted: 'ignore',
      confidence: 0.1,
    },
  ],
};

// StartPass 標準スキーマ定義
const STANDARD_SCHEMA = [
  { value: 'mrr_total', label: 'MRR (月次経常収益)' },
  { value: 'mrr_new', label: 'MRR (新規獲得)' },
  { value: 'mrr_churn', label: 'MRR (解約)' },
  { value: 'revenue_total', label: '総売上 (Revenue)' },
  { value: 'burn_rate', label: 'Burn Rate (総支出)' },
  { value: 'cost_ads', label: '広告宣伝費' },
  { value: 'cash_balance', label: '現預金残高' },
  { value: 'kpi_uu', label: 'UU (ユニークユーザー)' },
  { value: 'ignore', label: '取り込まない (Ignore)' },
];

export default function ImportMappingPage() {
  const navigate = useNavigate();
  const { importId } = useParams();

  // State
  const [mappings, setMappings] = useState(MOCK_AI_ANALYSIS.detectedItems);
  const [config, setConfig] = useState({
    headerRow: MOCK_AI_ANALYSIS.headerRow,
    dateOrientation: MOCK_AI_ANALYSIS.dateOrientation,
  });
  const [saveConfig, setSaveConfig] = useState(true);

  // マッピング変更ハンドラ
  const handleMappingChange = (id, newValue) => {
    setMappings((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, predicted: newValue, manualOverride: true }
          : item
      )
    );
  };

  // インポート実行
  const handleImport = () => {
    // ここでAPIに保存リクエストを送る想定
    console.log('Importing with config:', {
      importId,
      config,
      mappings,
      saveConfig,
    });

    // 完了トースト表示などの処理を挟んで遷移
    alert('インポートを開始しました。バックグラウンドで処理されます。');
    navigate('/kpi-analysis');
  };

  // 信頼度バッジコンポーネント
  const ConfidenceBadge = ({ score }) => {
    if (score >= 0.9) {
      return (
        <span className="flex items-center gap-1 text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider border border-emerald-100">
          <Check size={10} /> High ({Math.round(score * 100)}%)
        </span>
      );
    } else if (score >= 0.5) {
      return (
        <span className="flex items-center gap-1 text-[9px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-100">
          <AlertTriangle size={10} /> Med ({Math.round(score * 100)}%)
        </span>
      );
    } else {
      return (
        <span className="flex items-center gap-1 text-[9px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full uppercase tracking-wider border border-slate-200">
          <HelpCircle size={10} /> Low ({Math.round(score * 100)}%)
        </span>
      );
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FBFF] font-sans text-slate-900 overflow-hidden text-left relative selection:bg-indigo-600">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden relative text-left">
        {/* --- Header --- */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-200"
            >
              <ArrowLeft size={18} className="text-slate-500" />
            </button>
            <div className="text-left leading-none">
              <h1 className="text-sm font-black tracking-widest text-slate-900 uppercase italic">
                Data Mapping
              </h1>
              <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">
                Human-in-the-Loop Verification • ID: {importId || 'TEMP'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                Source File
              </p>
              <p className="text-xs font-black text-slate-700">
                {MOCK_AI_ANALYSIS.fileName}
              </p>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <button
              onClick={handleImport}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 group"
            >
              <Database
                size={14}
                className="group-hover:scale-110 transition-transform"
              />
              インポート実行
            </button>
          </div>
        </header>

        {/* --- Main Content --- */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 scrollbar-hide">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* 1. Basic Settings Panel */}
            <section className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                  <LayoutTemplate size={20} />
                </div>
                <h2 className="text-lg font-black text-slate-900 uppercase italic tracking-tight">
                  Structure Configuration
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">
                    ヘッダー行 (Header Row)
                  </label>
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Table size={20} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-700">
                      Row
                    </span>
                    <input
                      type="number"
                      value={config.headerRow}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          headerRow: parseInt(e.target.value),
                        })
                      }
                      className="w-20 bg-white border border-slate-200 rounded-lg px-3 py-1 text-center font-bold text-slate-900 outline-none focus:border-indigo-500"
                    />
                    <span className="text-xs text-slate-400 ml-auto">
                      ※AI検知
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">
                    時系列データの方向 (Timeline)
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() =>
                        setConfig({ ...config, dateOrientation: 'column' })
                      }
                      className={`flex-1 p-4 rounded-2xl border flex items-center justify-center gap-3 transition-all ${
                        config.dateOrientation === 'column'
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                          : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      <ArrowRight size={18} /> 横持ち (列)
                    </button>
                    <button
                      onClick={() =>
                        setConfig({ ...config, dateOrientation: 'row' })
                      }
                      className={`flex-1 p-4 rounded-2xl border flex items-center justify-center gap-3 transition-all ${
                        config.dateOrientation === 'row'
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                          : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      <ArrowDownRight size={18} /> 縦持ち (行)
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Mapping Table */}
            <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden relative">
              <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                    <Database size={20} />
                  </div>
                  <h2 className="text-lg font-black text-slate-900 uppercase italic tracking-tight">
                    Semantic Mapping
                  </h2>
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-200">
                  {mappings.length} Items Detected
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-8 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-1/3">
                        Source Column
                      </th>
                      <th className="px-8 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-1/4">
                        Sample Value
                      </th>
                      <th className="px-8 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-1/3">
                        StartPass KPI
                      </th>
                      <th className="px-8 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">
                        Confidence
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {mappings.map((item) => (
                      <tr
                        key={item.id}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          item.confidence < 0.5 ? 'bg-slate-50/30' : ''
                        }`}
                      >
                        <td className="px-8 py-5">
                          <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            {item.source}
                            {item.manualOverride && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-amber-400"
                                title="Manually Modified"
                              ></span>
                            )}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded w-fit">
                            {item.sample}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="relative group">
                            <select
                              value={item.predicted}
                              onChange={(e) =>
                                handleMappingChange(item.id, e.target.value)
                              }
                              className={`
                                w-full appearance-none bg-white border rounded-xl px-4 py-3 text-xs font-bold outline-none cursor-pointer transition-all
                                ${
                                  item.predicted === 'ignore'
                                    ? 'text-slate-400 border-slate-200'
                                    : 'text-indigo-700 border-indigo-200 bg-indigo-50/30 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                                }
                              `}
                            >
                              {STANDARD_SCHEMA.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              size={14}
                            />
                          </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end">
                            <ConfidenceBadge score={item.confidence} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-4 pb-20">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                    saveConfig
                      ? 'bg-indigo-600 border-indigo-600'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {saveConfig && <Check size={14} className="text-white" />}
                </div>
                <input
                  type="checkbox"
                  checked={saveConfig}
                  onChange={() => setSaveConfig(!saveConfig)}
                  className="hidden"
                />
                <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 select-none">
                  このマッピング設定を保存する (次回自動化)
                </span>
              </label>

              <div className="flex gap-4">
                <button
                  onClick={() => navigate(-1)}
                  className="px-6 py-3 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition-all"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleImport}
                  className="px-10 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
                >
                  Confirm & Import
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
