# Firebase Auth (Email/Password) Template

Next.js (App Router) と Firebase Authentication（メールアドレス / パスワード認証）で構成した、
最小実装のログイン・ログアウトテンプレートです。

※ 本テンプレートではサインアップ機能は含まず、
既存ユーザーのログイン処理に特化した最小構成です。

実案件での導入を前提とし、認証ロジックは `features/auth` 配下に集約。
UI とロジックを分離した構成を採用しています。

## プロジェクト概要

- ログインページで Email / Password 認証を実行
- ログイン状態に応じてヘッダーの表示を切り替え（`ログイン` / `ログアウト`）
- `react-hook-form` + `zod` でフォームバリデーション
- Firebase Auth エラーコードに基づくメッセージ出し分け

## 技術スタック

- Framework: Next.js 16.1.6 (App Router)
- Language: TypeScript 5
- Runtime: React 19
- Styling: Tailwind CSS v4
- UI Components: shadcn/ui
- Authentication: Firebase SDK v12 (Email/Password)
- Form: react-hook-form + zod

## 推奨環境

- Node.js 20 以上
- npm（または pnpm / yarn）

## ディレクトリ構成

```text
src/
  app/
    layout.tsx              # ルートレイアウト（Header含む）
    page.tsx                # トップページ
    login/page.tsx          # ログインページ
  components/
    header/
      Header.tsx            # ヘッダー本体
      UserMenu.tsx          # 認証状態でログイン/ログアウト表示切替
    ui/                     # shadcn/ui コンポーネント
  features/
    auth/
      lib/firebase.ts       # Firebase 初期化
      hooks/useLoginForm.ts # ログイン処理・エラーハンドリング
      schema/formSchema.ts  # zod バリデーション
```

## セットアップ手順

### 1. リポジトリ取得

```bash
git clone https://github.com/your-username/nextjs-firebase-auth-email-template.git
cd nextjs-firebase-auth-email-template
```

### 2. 依存関係インストール

```bash
npm install
```

### 3. 環境変数ファイル作成

プロジェクトルートに `.env.local` を作成し、以下を設定してください。

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

> `NEXT_PUBLIC_` プレフィックスはクライアント側で Firebase SDK を使うために必要です。

### 3. Firebase 側の準備

1. Firebase Console でプロジェクトを作成
2. 「Authentication」→「Sign-in method」で `メール / パスワード` を有効化
3. 「プロジェクト設定」→「全般」→ Web アプリを追加
4. 表示された Firebase 構成値を `.env.local` に設定

## 起動方法

```bash
npm run dev
```

ブラウザで以下を開いて確認します。

- `http://localhost:3000`（トップ）
- `http://localhost:3000/login`（ログイン）

## 実装メモ

- ログイン処理は `src/features/auth/hooks/useLoginForm.ts` に集約
- Firebase エラーは `error.code` で判定（`message` の文字列判定はしない）
- ヘッダーの `UserMenu` で認証状態に応じた UI 切り替えを実施

## 今後の拡張案

- サーバー側ガード（Middleware / 保護レイアウト）による認可強化
- サインアップ / パスワードリセット / メール認証の追加
- 認証エラーの監視基盤連携（Sentry など）
- E2E テスト（Playwright）と CI 導入

## ライセンス

このプロジェクトは MIT License のもとで公開されています
