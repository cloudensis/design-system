import typographyCss from "../../../../src/styles/typography.css?raw";
import { Layout } from "../layout.tsx";

const typography = [...typographyCss.matchAll(/--text-([\w-]+?):\s*([^;]+);/g)].reduce<
  Record<string, Record<string, string>>
>((styles, [, name = "", value = ""]) => {
  const [base = "", property = "font-size"] = name.split("--");
  styles[base] = { ...styles[base], [property]: value.trim() };
  return styles;
}, {});

const fonts = [...typographyCss.matchAll(/^\s*--font-([\w-]+):\s*([^;]+);/gm)].map(
  ([, name = "", value = ""]) => ({
    name,
    value: value.trim().replace(/\s+/g, " "),
  }),
);

export function TypographyPage() {
  return (
    <Layout path="/styles/typography" title="Typography" description="タイポグラフィのトークン">
      <table class="table">
        <thead>
          <tr>
            <th>変数</th>
            <th>値</th>
            <th>見本</th>
          </tr>
        </thead>
        <tbody>
          {fonts.map(({ name, value }) => (
            <tr key={name}>
              <td class="typography-name">--font-{name}</td>
              <td class="mono">{value}</td>
              <td class="typography-font-sample" style={`font-family: ${value}`}>
                Aa あア亜 0123
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <table class="table">
        <thead>
          <tr>
            <th>変数</th>
            <th>値</th>
            <th>見本</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(typography).map(([name, style]) => (
            <tr key={name}>
              <td class="typography-name">--text-{name}</td>
              <td class="mono">
                {Object.entries(style).map(([property, value]) => (
                  <div key={property}>
                    {property}: {value}
                  </div>
                ))}
              </td>
              <td
                style={Object.entries(style)
                  .map(([property, value]) => `${property}: ${value}`)
                  .join("; ")}
              >
                見出し Heading
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}
