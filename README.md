# クイズ

ブラウザで遊べるクイズアプリです。Vite + React + TypeScript で作っています。

公開サイト: https://harupiyo99.github.io/quiz-app/

## 機能

- 選択式（2〜10択）と数値入力の問題
- 登録した問題からランダムに出題（標準5問 / 10問 / 15問 / 30問）
- 問題の追加・編集・削除
- クイズの中断と再開
- 最高結果と前回の結果の記録、リセット
- ライト / ダークモードの切り替え

問題や記録は、お使いのブラウザの localStorage に保存されます。ほかの端末やブラウザとは共有されません。

## 開発

Node.js 20.19 以上（20系）または 22.12 以上が必要です。

```bash
npm ci
npm run dev
```

変更後の確認:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## 公開

`main` ブランチに push すると、GitHub Actions が型チェック・lint・ビルドを行い、成功すれば GitHub Pages に公開します。
