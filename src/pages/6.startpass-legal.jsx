import React from 'react';
import { TrendingUp, ArrowUp, FileText, Lock, Building2 } from 'lucide-react';

// --- コンテンツデータ (実際はCMSや別ファイルから取得) ---
const legalContent = {
  terms: {
    title: 'StartPass Cockpit 利用規約',
    date: '2025年5月1日 制定',
    sections: [
      {
        heading: '第1条 (適用)',
        body: '本規約は、株式会社StartPass（以下「当社」）が提供する「StartPass Cockpit」の利用に関する、当社と登録ユーザーとの間のあらゆる関係に適用されます。ユーザーは、本サービスを利用する前に本規約をよく読み、これに同意するものとします。',
      },
      {
        heading: '第2条 (利用登録とアカウント)',
        body: '本サービスの利用を希望する者は、本規約に同意の上、当社の定める方法により登録申請を行うものとします。当社は、登録申請者に以下の事由があると判断した場合、登録を拒否することができ、その理由について一切の開示義務を負いません。\n\n1. 登録申請に際し、虚偽の事項を届け出た場合\n2. 過去に本規約に違反したことがある者からの申請である場合\n3. その他、当社が登録を相当でないと判断した場合',
      },
      {
        heading: '第3条 (データの取扱い)',
        body: 'ユーザーは、本サービスを通じて外部サービス（freee, SmartHRなど）から連携する財務データ、人事データ、その他全てのデータ（以下「連携データ」）を、当社の「AI経営参謀」機能による分析・レポート生成、および本サービスの改善目的のために利用することを許諾するものとします。連携データの取扱いについては、別途定めるプライバシーポリシーに従います。',
      },
      // ... 他の条項
    ],
  },
  privacy: {
    title: 'プライバシーポリシー',
    date: '2025年5月1日 制定',
    sections: [
      {
        heading: '1. 個人情報の定義',
        body: '本ポリシーにおいて「個人情報」とは、個人情報保護法に定める個人情報（生存する個人に関する情報であって、氏名、生年月日、その他の記述等により特定の個人を識別できる情報）を指します。',
      },
      {
        heading: '2. 取得と利用目的',
        body: '当社が個人情報を取得・利用する目的は、以下の通りです。\n\n1. 本サービス提供・運営のため\n2. ユーザーからのお問い合わせに回答するため\n3. ユーザーが利用中のサービスの新機能、更新情報、キャンペーン等のご案内をメールで送付するため\n4. メンテナンス、重要なお知らせなど、必要に応じたご連絡のため',
      },
      {
        heading: '3. 第三者提供',
        body: '当社は、法令に定める場合を除き、事前にユーザーの同意を得ることなく、個人情報を第三者に提供しません。ただし、サービス提供のために必要な業務委託先に開示する場合を除きます。',
      },
      // ... 他の条項
    ],
  },
  tokushoho: {
    title: '特定商取引法に基づく表記',
    date: '2025年5月1日 制定',
    info: [
      { item: '事業者名', value: '株式会社StartPass' },
      { item: '代表者名', value: '〇〇 〇〇' },
      { item: '所在地', value: '東京都渋谷区神宮前1-1-1' },
      { item: '電話番号', value: '03-xxxx-xxxx (受付時間: 平日10:00〜17:00)' },
      { item: 'メールアドレス', value: 'support@startpass.jp' },
      { item: '販売価格', value: '商品・サービスごとに表示（月額/年額表示）' },
      { item: '支払い方法', value: 'クレジットカード決済' },
      {
        item: '支払い時期',
        value:
          '月額プラン：毎月、または初月登録時\n年額プラン：初年度登録時および翌年以降の契約応当日',
      },
      { item: 'サービスの提供時期', value: '支払い手続き完了後、即時' },
      {
        item: '返品・キャンセル',
        value:
          'デジタルコンテンツの性質上、返金はできません。解約は次期更新日から適用されます。',
      },
    ],
  },
};

// --- メインコンポーネント ---
export default function LegalPage() {
  const [activeTab, setActiveTab] = React.useState('terms');
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  // URLハッシュからの初期タブ設定
  React.useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && legalContent[hash]) {
      setActiveTab(hash);
    }
  }, []);

  // スクロール検知とトップへ戻るボタン
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentContent = legalContent[activeTab];

  const tabs = [
    { id: 'terms', label: '利用規約', icon: FileText, urlHash: '#terms' },
    {
      id: 'privacy',
      label: 'プライバシーポリシー',
      icon: Lock,
      urlHash: '#privacy',
    },
    {
      id: 'tokushoho',
      label: '特定商取引法',
      icon: Building2,
      urlHash: '#tokushoho',
    },
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.history.pushState(null, '', `#${tabId}`); // URLハッシュを更新
    window.scrollTo({ top: 0, behavior: 'smooth' }); // タブ切り替え時にトップへ
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center shadow-md">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                StartPass Cockpit
              </span>
            </a>
            <a
              href="/login"
              className="text-sm font-medium text-teal-600 hover:text-teal-700 transition"
            >
              ログイン
            </a>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-6 pt-12 pb-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-4">
            法令および規約
          </h1>
          <p className="text-center text-gray-600 mb-12">
            サービスをご利用いただく前に、必ず内容をご確認ください。
          </p>

          {/* タブ切り替えボタン */}
          <div className="mb-10 sticky top-[68px] z-30 bg-gray-50 pt-2 pb-4">
            <div className="flex justify-center border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 text-base font-medium transition duration-150 ease-in-out ${
                    activeTab === tab.id
                      ? 'border-b-4 border-teal-600 text-teal-700'
                      : 'border-b-4 border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* コンテンツ表示エリア */}
          <article className="bg-white p-8 sm:p-10 rounded-xl shadow-lg border border-gray-100">
            <header className="mb-8 border-b border-gray-100 pb-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {currentContent.title}
              </h2>
              <p className="text-sm text-gray-500">{currentContent.date}</p>
            </header>

            {/* 利用規約 / プライバシーポリシー コンテンツ */}
            {(activeTab === 'terms' || activeTab === 'privacy') && (
              <div className="space-y-8">
                {currentContent.sections.map((section, index) => (
                  <section key={index}>
                    <h3 className="text-xl font-bold text-gray-900 border-l-4 border-teal-600 pl-3 mb-3">
                      {section.heading}
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>
            )}

            {/* 特定商取引法に基づく表記 コンテンツ */}
            {activeTab === 'tokushoho' && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
                  <tbody className="bg-white divide-y divide-gray-100">
                    {currentContent.info.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition">
                        <th
                          scope="row"
                          className="px-6 py-4 text-left text-sm font-medium text-gray-900 bg-gray-50 w-1/3"
                        >
                          {item.item}
                        </th>
                        <td className="px-6 py-4 text-sm text-gray-700 whitespace-pre-wrap w-2/3">
                          {item.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-500 text-center">
                最終更新日: {currentContent.date.split(' ')[0]}
              </p>
            </div>
          </article>
        </div>
      </main>

      {/* トップへ戻るボタン */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full shadow-lg transition duration-300 ease-in-out z-50 transform hover:scale-110"
          aria-label="トップへ戻る"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
