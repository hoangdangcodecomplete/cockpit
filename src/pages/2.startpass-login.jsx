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
  ArrowRight,
  Loader2,
  Key,
} from 'lucide-react';

// --- バリデーションスキーマ定義 (Zod) ---
const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'メールアドレスを入力してください' })
    .email({ message: '正しいメールアドレスの形式で入力してください' }),
  password: z.string().min(1, { message: 'パスワードを入力してください' }),
});

// --- メインコンポーネント ---
export default function LoginPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null); // APIエラー等の表示用

  // React Hook Formの設定
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
  });

  // ログイン処理（モック）
  const onSubmit = async (data) => {
    setFormError(null);
    try {
      // TODO: ここで実際のバックエンドAPIを呼び出す (POST /api/v1/auth/login)
      console.log('Login attempt with:', data);

      // 擬似的なAPIコールと遅延
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // モック：デモアカウント成功
      if (data.email === 'demo@startpass.jp' && data.password === 'demo1234') {
        // ログイン成功時の処理
        navigate('/dashboard'); // ダッシュボードへ遷移
        return;
      }

      // それ以外は失敗とみなす
      throw new Error('メールアドレスまたはパスワードが正しくありません。');
    } catch (error) {
      console.error('Login failed:', error);
      setFormError(
        error.message ||
          'ログインに失敗しました。しばらく経ってから再度お試しください。'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* ヘッダーロゴ */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link
          to="/"
          className="flex justify-center items-center space-x-2 group"
        >
          <div className="bg-teal-600 p-2 rounded-lg group-hover:bg-teal-700 transition shadow-sm">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-2xl text-gray-900">
            StartPass Cockpit
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          アカウントにログイン
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          AI経営参謀が、あなたの帰りを待っています。
        </p>
      </div>

      {/* ログインフォームカード */}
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
            {/* メールアドレス入力フィールド */}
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

            {/* パスワード入力フィールド */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  パスワード
                </label>
                <div className="text-sm">
                  <Link
                    to="/password-reset" // 4. パスワードリセット画面へ
                    className="font-medium text-teal-600 hover:text-teal-500 transition"
                  >
                    パスワードをお忘れですか？
                  </Link>
                </div>
              </div>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-lg border ${
                    errors.password
                      ? 'border-red-300 text-red-900 focus:outline-none focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-teal-500 focus:border-teal-500'
                  } shadow-sm placeholder-gray-400 transition ease-in-out duration-150`}
                  placeholder="••••••••"
                  {...register('password')}
                />
              </div>
              {/* エラーメッセージ */}
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* ログインボタン */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:-translate-y-0.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ログイン中...
                  </>
                ) : (
                  <>
                    ログイン
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* デモアカウント情報 */}
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-xs text-gray-700 font-semibold mb-1 flex items-center gap-1">
              <Key className="w-3 h-3 text-teal-600" />
              デモアカウント情報 (Login OK)
            </p>
            <p className="text-xs text-gray-600">
              メール: <strong>demo@startpass.jp</strong>
              <br />
              パスワード: <strong>demo1234</strong>
            </p>
          </div>

          {/* 新規登録へのリンク */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  StartPass Cockpitは初めてですか？
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/register" // 3. 新規登録画面へ
                className="font-medium text-teal-600 hover:text-teal-500 transition flex items-center justify-center group"
              >
                無料でアカウントを作成する
                <ArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
