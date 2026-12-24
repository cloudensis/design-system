import { Code } from "../components/code.tsx";
import { Select } from "../../../../src/components/select.tsx";
import { Layout } from "../layout.tsx";

const importTsx = `import { Select } from "@cloudensis/design-system/components/select";

<label for="type">種類</label>
<Select id="type" name="type">
  <option value="">選択してください</option>
  <option value="a">選択肢 A</option>
</Select>`;

export function SelectPage() {
  return (
    <Layout path="/components/select" title="Select" description="Select コンポーネント">
      <div class="preview fields">
        <div class="field">
          <label for="sample-select" class="label">
            選択肢
          </label>
          <Select id="sample-select">
            <option value="">選択してください</option>
            <option value="a">選択肢 A</option>
            <option value="b">選択肢 B</option>
          </Select>
        </div>
        <div class="field">
          <label for="sample-select-error" class="label">
            エラー
          </label>
          <Select
            id="sample-select-error"
            aria-invalid="true"
            aria-describedby="sample-select-error-message"
          >
            <option value="">選択してください</option>
            <option value="a">選択肢 A</option>
            <option value="b">選択肢 B</option>
          </Select>
          <p id="sample-select-error-message" class="error">
            選択してください。
          </p>
        </div>
        <div class="field">
          <label for="sample-select-disabled" class="label">
            disabled
          </label>
          <Select id="sample-select-disabled" disabled>
            <option value="">disabled</option>
          </Select>
        </div>
      </div>
      <Code>{importTsx}</Code>
    </Layout>
  );
}
