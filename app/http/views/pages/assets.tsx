import { Layout } from "../layout.tsx";

const assets = [
  {
    file: "favicon.svg",
    width: 42,
    height: 24,
    description: "favicon",
    alt: "cloudensis のロゴマーク",
  },
  {
    file: "logo.png",
    width: 512,
    height: 512,
    description: "apple-touch-icon など",
    alt: "cloudensis のロゴマーク",
  },
  {
    file: "ogp.png",
    width: 1200,
    height: 630,
    description: "OGP 画像",
    alt: "cloudensis のロゴ",
  },
];

export function AssetsPage() {
  return (
    <Layout path="/assets" title="Assets" description="配布している画像">
      <div class="sections">
        {assets.map((asset) => (
          <section key={asset.file} class="section">
            <h2 class="heading-3">{asset.file}</h2>
            <p class="note">
              {asset.description}（{asset.width} × {asset.height}）
            </p>
            <p class="path">@cloudensis/design-system/assets/{asset.file}</p>
            <img
              src={`/${asset.file}`}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              class="assets-image"
            />
          </section>
        ))}
      </div>
    </Layout>
  );
}
