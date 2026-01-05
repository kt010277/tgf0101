'use client'; // LIFFはブラウザで動くため必須

import { useEffect, useState } from 'react';
import liff from '@line/liff';

export default function Home() {
  const [profile, setProfile] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // LIFFの初期化処理
    const initLiff = async () => {
      try {
        await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID as string });
        
        // 未ログインの場合はログイン画面へ（LINEアプリ外で開かれた場合などの対応）
        if (!liff.isLoggedIn()) {
          liff.login();
          return;
        }

        // プロフィール情報の取得
        const profile = await liff.getProfile();
        setProfile(profile);
      } catch (err) {
        console.error(err);
        setError('LIFF initialization failed');
      }
    };

    initLiff();
  }, []);

  // ローディング・エラー表示
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;
  if (!profile) return <div className="p-10 text-center">Loading...</div>;

  // メイン表示（プロフィールカード）
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Hello, LIFF!</h1>
        
        {/* アイコン画像 */}
        <div className="flex justify-center mb-4">
          {profile.pictureUrl ? (
            <img // 簡易的な実装のためimgタグを使用
              src={profile.pictureUrl}
              alt="User Icon"
              className="w-24 h-24 rounded-full border-4 border-green-500"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-300" />
          )}
        </div>

        {/* ユーザー名 */}
        <p className="text-xl font-semibold text-gray-700 mb-2">
          {profile.displayName}
        </p>
        
        {/* ステータスメッセージ */}
        <p className="text-gray-500 text-sm">
          {profile.statusMessage || 'No status message'}
        </p>

        <div className="mt-8 pt-4 border-t border-gray-100 text-xs text-gray-400">
          User ID: {profile.userId.slice(0, 10)}...
        </div>
      </div>
    </main>
  );
}