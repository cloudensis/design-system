# @cloudensis/design-system

cloudensis の CSS トークン・記事用スタイル・Hono JSX コンポーネント。

仕様は[ドキュメントサイト](https://design-system.cloudensis.com/)を参照してください。

## 導入

Hono v4 が必要です。

```sh
npm install @cloudensis/design-system
```

```css
@import "@cloudensis/design-system/index.css";
```

```tsx
import { Button } from "@cloudensis/design-system/components/button";
```

## 開発

| script              | 内容                                                                   |
| ------------------- | ---------------------------------------------------------------------- |
| `npm run dev`       | ドキュメントサイトの開発サーバー                                       |
| `npm run build`     | コンポーネントを `dist/` にビルド（CSS はビルドせず `src` から配布）   |
| `npm run deploy`    | ドキュメントサイトをビルド（各ページを SSG）して Cloudflare にデプロイ |
| `npm run check`     | フォーマット・lint・型チェック（`npm run fix` で修正）                 |
| `npm test`          | ドキュメントサイトのテスト                                             |
| `npm run test:a11y` | ドキュメントサイトを axe で検査                                        |

## 構成

```
src/                      npm で配布するトークン・スタイル・コンポーネント
app/                      ドキュメントサイト（構成は ts-http-server の雛形と同じ）
├── index.ts              Worker のエントリーポイント
├── http/
│   ├── app.ts            全ルートとミドルウェア
│   ├── factory.ts        Env の型と、ハンドラ・ミドルウェアを作る関数
│   ├── handlers/         1 エンドポイント 1 ファイル。画面は page/ に置く
│   ├── middleware/
│   └── views/            画面の JSX と CSS
└── lib/                  サイトの情報とサイドメニューの項目
tests/                    Playwright による axe の検査
```

ページを追加するときは、`views/pages/`・`handlers/page/`・`http/app.ts` に加えて、`lib/nav.ts` にも追加する（テストと axe の検査は `nav.ts` のページを対象にする）。

## リリース

1. 変更を main にマージする（`package.json` の `version` は `0.0.0` のまま変えない）
2. 公開するバージョンのタグ（例: `0.12.0`）で GitHub の Release を作成する
3. npm への publish とドキュメントサイトのデプロイが自動で行われる

デプロイは [cf CLI](https://www.npmjs.com/package/cf) で Cloudflare Workers に行います（設定は `cloudflare.config.ts`）。Pull Request を開く・更新すると `pr-<number>.preview.design-system.cloudensis.com` に Preview がデプロイされ、閉じる・マージすると削除されます。Secrets の `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` が必要です。
