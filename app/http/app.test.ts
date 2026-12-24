import { env } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";
import app from "./app.ts";
import { nav } from "../lib/nav.ts";

const request = (path: string) => app.request(path, undefined, env);

describe("docs", () => {
  it.each(nav.flatMap((group) => group.items.map((item) => item.href)))(
    "%s を表示する",
    async (path) => {
      const res = await request(path);
      expect(res.status).toBe(200);
      expect(await res.text()).toContain('<link rel="stylesheet" href="');
    },
  );

  it("存在しないページは 404", async () => {
    const res = await request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("ページが見つかりません");
  });

  it("セキュリティヘッダーを付ける", async () => {
    const res = await request("/");
    expect(res.headers.get("Content-Security-Policy")).toContain("script-src 'none'");
  });
});
