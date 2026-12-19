import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  /* ドキュメントサイト。パッケージで配布しているアセットを、そのままサイトでも配信する。 */
  publicDir: "src/assets",
  plugins: [cloudflare()],
  /* パッケージの配布物。CSS はビルドせず src のファイルをそのまま配布する。 */
  pack: {
    entry: ["src/{components,brand,icons}/**/*.tsx"],
    unbundle: true,
    fixedExtension: false,
    dts: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
