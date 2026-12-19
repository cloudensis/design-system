import type { Handler } from "hono";
import { Code } from "../../code.tsx";
import { CheckIcon } from "../../../src/icons/check.tsx";
import { CopyIcon } from "../../../src/icons/copy.tsx";
import { MenuIcon } from "../../../src/icons/menu.tsx";
import { XIcon } from "../../../src/icons/x.tsx";

const icons = [
  { name: "CheckIcon", file: "check", Component: CheckIcon },
  { name: "CopyIcon", file: "copy", Component: CopyIcon },
  { name: "MenuIcon", file: "menu", Component: MenuIcon },
  { name: "XIcon", file: "x", Component: XIcon },
];

const importTsx = `import { CheckIcon } from "@cloudensis/design-system/icons/check";

<CheckIcon />
<CheckIcon class="large-icon" />
<CheckIcon label="完了" />`;

function Page() {
  return (
    <>
      <p>
        色は currentColor を使います。大きさは既定で 1rem 四方で、class で上書きできます。label
        を省略すると装飾として扱い、スクリーンリーダーから隠します。
      </p>
      <Code>{importTsx}</Code>
      <div class="sections">
        {icons.map(({ name, file, Component }) => (
          <section key={name} class="section">
            <h2 class="heading-3">{name}</h2>
            <p class="path">@cloudensis/design-system/icons/{file}</p>
            <div class="preview row icons-icons">
              <Component />
              <Component class="icons-size-6" />
              <Component class="icons-size-8" />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

const ssg = true;

const GET: Handler = (c) =>
  c.render(<Page />, {
    title: "Icons",
    description: "アイコンコンポーネント",
  });

export { GET, ssg };
