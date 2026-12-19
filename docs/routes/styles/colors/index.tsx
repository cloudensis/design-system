import type { Handler } from "hono";
import colorsCss from "../../../../src/styles/colors.css?raw";

const colors = [...colorsCss.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({
  name,
  value: value.trim(),
}));

function Swatch({ name, value }: { name: string; value: string }) {
  const onEmphasis = name.endsWith("-on-emphasis") ? " colors-on-emphasis" : "";

  if (name.startsWith("text-color-")) {
    return (
      <span
        aria-hidden="true"
        class={`colors-swatch colors-text${onEmphasis}`}
        style={`color: ${value}`}
      />
    );
  }
  if (name.startsWith("border-color-")) {
    return (
      <span class={`colors-swatch colors-border${onEmphasis}`} style={`border-color: ${value}`} />
    );
  }
  if (name.startsWith("outline-color-")) {
    return <span class="colors-swatch colors-outline" style={`outline-color: ${value}`} />;
  }
  if (name.startsWith("accent-color-")) {
    return (
      <input
        type="checkbox"
        checked
        inert
        class="colors-checkbox"
        style={`accent-color: ${value}`}
      />
    );
  }
  return <span class="colors-swatch" style={`background-color: ${value}`} />;
}

function Page() {
  return (
    <table class="table">
      <thead>
        <tr>
          <th>名前</th>
          <th>値</th>
          <th>見本</th>
        </tr>
      </thead>
      <tbody>
        {colors.map(({ name, value }) => (
          <tr key={name}>
            <td class="mono">--{name}</td>
            <td class="mono">{value}</td>
            <td>
              <Swatch name={name} value={value} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const ssg = true;

const GET: Handler = (c) =>
  c.render(<Page />, {
    title: "Colors",
    description: "色のトークン",
  });

export { GET, ssg };
