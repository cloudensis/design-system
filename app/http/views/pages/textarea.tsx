import { Code } from "../components/code.tsx";
import { Textarea } from "../../../../src/components/textarea.tsx";
import { Layout } from "../layout.tsx";

const importTsx = `import { Textarea } from "@cloudensis/design-system/components/textarea";

<label for="message">お問い合わせ内容</label>
<Textarea id="message" rows={4} />`;

export function TextareaPage() {
  return (
    <Layout path="/components/textarea" title="Textarea" description="Textarea コンポーネント">
      <div class="preview fields">
        <div class="field">
          <label for="sample-textarea" class="label">
            お問い合わせ内容
          </label>
          <Textarea id="sample-textarea" rows={4} placeholder="ご用件をお書きください" />
        </div>
        <div class="field">
          <label for="sample-textarea-error" class="label">
            エラー
          </label>
          <Textarea
            id="sample-textarea-error"
            rows={2}
            aria-invalid="true"
            aria-describedby="sample-textarea-error-message"
          />
          <p id="sample-textarea-error-message" class="error">
            お問い合わせ内容を入力してください。
          </p>
        </div>
        <div class="field">
          <label for="sample-textarea-disabled" class="label">
            disabled
          </label>
          <Textarea id="sample-textarea-disabled" rows={2} placeholder="disabled" disabled />
        </div>
      </div>
      <Code>{importTsx}</Code>
    </Layout>
  );
}
