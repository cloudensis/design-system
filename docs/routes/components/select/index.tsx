import type { Handler } from "hono";
import { Code } from "../../../code.tsx";
import { Select } from "../../../../src/components/select.tsx";

const importTsx = `import { Select } from "@cloudensis/design-system/components/select";

<label for="type">種類</label>
<Select id="type" name="type">
  <option value="">選択してください</option>
  <option value="a">選択肢 A</option>
</Select>`;

function Page() {
  return (
    <>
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
    </>
  );
}

const ssg = true;

const GET: Handler = (c) =>
  c.render(<Page />, {
    title: "Select",
    description: "Select コンポーネント",
  });

export { GET, ssg };
