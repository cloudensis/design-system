import { Code } from "../components/code.tsx";
import { siteName } from "../../../lib/site.ts";
import { Layout } from "../layout.tsx";

const installCss = `@import "@cloudensis/design-system/index.css";`;

const importTsx = `import { Button } from "@cloudensis/design-system/components/button";`;

export function HomePage() {
  return (
    <Layout
      path="/"
      title={siteName}
      description="cloudensis の CSS トークン・記事用スタイル・Hono JSX コンポーネント"
    >
      <div class="prose">
        <p>cloudensis の CSS トークン・記事用スタイル・Hono JSX コンポーネントです。</p>
        <h2>導入</h2>
        <p>Hono v4 が必要です。</p>
        <Code>npm install @cloudensis/design-system</Code>
        <p>CSS で index.css を読み込みます。</p>
        <Code>{installCss}</Code>
        <p>
          index.css にはフォント・色・タイポグラフィ・角丸のトークン、リセット、body
          とフォーカス枠の既定のスタイル、記事用スタイルと、コンポーネントのスタイルが含まれます。
        </p>
        <p>
          コンポーネントのスタイルは @scope で書かれ、@layer components に入っています。クラス名は
          button・input
          などコンポーネントの名前と同じなので、利用側で同じクラス名を使わないでください。レイヤーの外に書いたスタイルはレイヤーの中より優先されるため、class
          で渡したスタイルでコンポーネントの見た目を上書きできます。
        </p>
        <p>コンポーネントはファイルごとに import します。</p>
        <Code>{importTsx}</Code>
      </div>
    </Layout>
  );
}
