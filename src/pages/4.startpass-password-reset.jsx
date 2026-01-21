import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  TrendingUp,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Key,
} from 'lucide-react';

// --- バリデーションスキーマ定義 (Zod) ---
const resetSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'メールアドレスを入力してください' })
    .email({ message: '正しいメールアドレスの形式で入力してください' }),
});

// --- メインコンポーネント ---
export default function PasswordResetPage() {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false); // 送信完了状態
  const [formError, setFormError] = useState(null); // APIエラー等の表示用
  const [submittedEmail, setSubmittedEmail] = useState(''); // 送信したメールアドレス保持用

  // React Hook Formの設定
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetSchema),
    mode: 'onSubmit',
  });

  // 送信処理（モック）
  const onSubmit = async (data) => {
    setFormError(null);
    try {
      // TODO: ここで実際のバックエンドAPIを呼び出す (POST /api/v1/auth/password-reset)
      console.log('Password reset request for:', data.email);

      // 擬似的なAPIコールと遅延
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // モック：エラーテスト用
      if (data.email === 'error@example.com') {
        throw new Error('システムエラーが発生しました。');
      }

      // 送信成功
      setSubmittedEmail(data.email);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Reset request failed:', error);
      setFormError(
        'リクエストの送信に失敗しました。しばらく経ってから再度お試しください。'
      );
    }
  };

  // --- 送信完了画面 ---
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-xl sm:px-10 border border-gray-100 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-teal-100 mb-4">
              <CheckCircle className="h-6 w-6 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              メールを送信しました
            </h2>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              <span className="font-medium text-gray-900">
                {submittedEmail}
              </span>{' '}
              宛に、 パスワード再設定用のリンクをお送りしました。
              <br />
              メール内のリンクから新しいパスワードを設定してください。
            </p>
            <div className="mt-6">
              <Link
                to="/login"
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 focus:outline-none transition"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                ログイン画面に戻る
              </Link>
            </div>
            <p className="mt-6 text-xs text-gray-500">
              メールが届かない場合は、迷惑メールフォルダをご確認いただくか、
              しばらく経ってから再度お試しください。
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- 入力フォーム画面 ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* ヘッダーロゴ & タイトル */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link
          to="/"
          className="inline-flex justify-center items-center space-x-2 group"
        >
          <div className="bg-teal-600 p-2 rounded-lg group-hover:bg-teal-700 transition shadow-sm">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-2xl text-gray-900">
            StartPass Cockpit
          </span>
        </Link>
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
          パスワードの再設定
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          ご登録のメールアドレスを入力してください。
          <br />
          再設定用のリンクをお送りします。
        </p>
      </div>

      {/* フォームカード */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-xl sm:px-10 border border-gray-100">
          {/* APIエラーメッセージ表示 */}
          {formError && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg flex items-start text-sm">
              <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* メールアドレス入力 */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                メールアドレス
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-lg border ${
                    errors.email
                      ? 'border-red-300 text-red-900 focus:outline-none focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-teal-500 focus:border-teal-500'
                  } shadow-sm placeholder-gray-400 transition ease-in-out duration-150`}
                  placeholder="you@example.com"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* 送信ボタン */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-70 disabled:cursor-not-allowed transition transform hover:-translate-y-0.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    送信中...
                  </>
                ) : (
                  <>
                    再設定メールを送信
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* ログイン画面への戻るリンク */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  パスワードを思い出しましたか？
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/login"
                className="font-medium text-teal-600 hover:text-teal-500 transition flex items-center justify-center group"
              >
                <ArrowLeft className="mr-1 w-4 h-4 transform group-hover:-translate-x-1 transition" />
                ログイン画面に戻る
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
