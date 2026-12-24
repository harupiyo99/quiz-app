# Project Overview
Vite + React + TypeScript で作るクイズアプリ。GitHub Pages での静的配信を想定する。

# Tech Stack & Rules
- TypeScript strict モード有効。`any` や安易な型アサーション（`as` の乱用）は避ける
- 外部UIライブラリは許可なく追加しない
- 永続化は localStorage のみ（バックエンドなし）
- GitHub Pages を見据え、アセット参照や vite.config.js の base 設定を壊さない

# Architecture
- 型定義は `src/types/`、純粋関数（シャッフル・採点・ストレージ）は `src/utils/`、状態管理は `src/hooks/` に分離する
- UIコンポーネントは `src/components/` に分割し、App.tsx を肥大化させない

# Workflow
- 複数ファイル変更時はまず計画（対象ファイルと理由）を提示してから実装する
- 実装後は `npx tsc --noEmit` と `npm run build`（必要なら lint）を実行し、エラーがあれば修正してから報告する