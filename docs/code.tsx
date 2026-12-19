type CodeProps = {
  children: string;
};

/** ドキュメントのコードの見本。ハイライトはしない。 */
export function Code({ children }: CodeProps) {
  /* テンプレートリテラルの前後の空行を落とす。 */
  const code = children.replace(/^[\r\n]+/, "").trimEnd();
  return (
    <pre class="not-prose code">
      {/* tabindex はキーボードでスクロールするため。 */}
      <code tabindex={0}>{code}</code>
    </pre>
  );
}
