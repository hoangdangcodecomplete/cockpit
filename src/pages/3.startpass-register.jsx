import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  TrendingUp,
  Building2,
  User,
  Mail,
  Lock,
  AlertCircle,
  ArrowRight,
  Loader2,
  Sparkles,
} from 'lucide-react';

// --- バリデーションスキーマ定義 (Zod) ---
const registerSchema = z.object({
  companyName: z.string().min(1, { message: '会社名を入力してください' }),
  userName: z.string().min(1, { message: '氏名を入力してください' }),
  email: z
    .string()
    .min(1, { message: 'メールアドレスを入力してください' })
    .email({ message: '正しいメールアドレスの形式で入力してください' }),
  password: z
    .string()
    .min(8, { message: 'パスワードは8文字以上で入力してください' })
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
      message:
        'パスワードは半角英大文字、小文字、数字をそれぞれ1つ以上含めてください',
    }),
});

// --- メインコンポーネント ---
export default function RegisterPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null); // APIエラー等の表示用

  // React Hook Formの設定
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
  });

  // 登録処理（モック）
  const onSubmit = async (data) => {
    setFormError(null);
    try {
      // TODO: ここで実際のバックエンドAPIを呼び出す (POST /api/v1/auth/register)
      console.log('Register attempt with:', data);

      // 擬似的なAPIコールと遅延
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // モック：特定の条件でエラーを出す例
      if (data.email === 'used@example.com') {
        throw new Error('このメールアドレスは既に登録されています。');
      }

      // 登録成功時の処理
      console.log('Registration successful, navigating to setup...');

      // 次のステップ「7. 初期セットアップ」へ遷移
      navigate('/setup');
    } catch (error) {
      console.error('Registration failed:', error);
      setFormError(
        error.message ||
          'アカウント作成に失敗しました。しばらく経ってから再度お試しください。'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* ヘッダーロゴ & メッセージ */}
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
          無料でアカウントを作成
        </h2>
        <p className="mt-3 text-base text-gray-600 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-teal-500 mr-1" />
          AI経営参謀が、あなたの会社の分析を始めます。
        </p>
      </div>

      {/* 登録フォームカード */}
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
            {/* 会社名入力 */}
            <div>
              <label
                htmlFor="companyName"
                className="block text-sm font-medium text-gray-700"
              >
                会社名
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building2
                    className="h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  />
                </div>
                <input
                  id="companyName"
                  type="text"
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-lg border ${
                    errors.companyName
                      ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-teal-500 focus:border-teal-500'
                  } shadow-sm placeholder-gray-400 transition ease-in-out duration-150`}
                  placeholder="株式会社StartPass"
                  {...register('companyName')}
                />
              </div>
              {errors.companyName && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.companyName.message}
                </p>
              )}
            </div>

            {/* 氏名入力 */}
            <div>
              <label
                htmlFor="userName"
                className="block text-sm font-medium text-gray-700"
              >
                氏名
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="userName"
                  type="text"
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-lg border ${
                    errors.userName
                      ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-teal-500 focus:border-teal-500'
                  } shadow-sm placeholder-gray-400 transition ease-in-out duration-150`}
                  placeholder="山田 太郎"
                  {...register('userName')}
                />
              </div>
              {errors.userName && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.userName.message}
                </p>
              )}
            </div>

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
                      ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500'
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

            {/* パスワード入力 */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                パスワード
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-lg border ${
                    errors.password
                      ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-teal-500 focus:border-teal-500'
                  } shadow-sm placeholder-gray-400 transition ease-in-out duration-150`}
                  placeholder="英大文字・小文字・数字を含む8文字以上"
                  {...register('password')}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                半角英大文字、小文字、数字をそれぞれ1つ以上含む、8文字以上のパスワードを設定してください。
              </p>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* 利用規約への同意テキスト (6. 規約・PP画面へリンク) */}
            <div className="text-xs text-gray-500 text-center leading-relaxed">
              アカウントを作成することで、
              <Link
                to="/legal#terms"
                className="text-teal-600 hover:text-teal-500 underline"
              >
                利用規約
              </Link>
              および
              <Link
                to="/legal#privacy"
                className="text-teal-600 hover:text-teal-500 underline"
              >
                プライバシーポリシー
              </Link>
              に同意したものとみなされます。
            </div>

            {/* 登録ボタン */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-70 disabled:cursor-not-allowed transition transform hover:-translate-y-0.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    アカウント作成中...
                  </>
                ) : (
                  <>
                    無料で始める
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* ログイン画面へのリンク */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  すでにアカウントをお持ちですか？
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/login" // 2. ログイン画面へ
                className="font-medium text-teal-600 hover:text-teal-500 transition flex items-center justify-center group"
              >
                ログインはこちら
                <ArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
