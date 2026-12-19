import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { type RouteModule, registerRoutes } from "./lib/router/index.ts";
import { renderer } from "./renderer.tsx";

const app = new Hono<AppEnv>();

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'none'"],
      // トークンの見本で style 属性を使う
      styleSrc: ["'self'", "'unsafe-inline'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
  }),
);
app.use(csrf());
app.use(async (c, next) => {
  const ip = c.req.header("CF-Connecting-IP");
  if (ip) {
    const { success } = await c.env.RATE_LIMITER.limit({ key: ip });
    if (!success) {
      throw new HTTPException(429);
    }
  }
  await next();
});
app.use(trimTrailingSlash({ alwaysRedirect: true }));
app.use(renderer);

registerRoutes(app, import.meta.glob<RouteModule>("./routes/**/index.{ts,tsx}", { eager: true }));

app.notFound((c) => {
  c.status(404);
  return c.render(<p>ページが見つかりません。</p>, {
    title: "404 Not Found",
    description: "ページが見つかりません",
    noindex: true,
  });
});

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse();
  }
  console.error(err);
  c.status(500);
  return c.render(<p>サーバーエラーが発生しました。</p>, {
    title: "500 Internal Server Error",
    description: "サーバーエラーが発生しました",
    noindex: true,
  });
});

export default app;
