import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { errorHandler } from "./handlers/error-handler.tsx";
import { assetsHandler } from "./handlers/page/assets.tsx";
import { buttonHandler } from "./handlers/page/button.tsx";
import { cloudensisHandler } from "./handlers/page/cloudensis.tsx";
import { colorsHandler } from "./handlers/page/colors.tsx";
import { homeHandler } from "./handlers/page/home.tsx";
import { iconsHandler } from "./handlers/page/icons.tsx";
import { inputHandler } from "./handlers/page/input.tsx";
import { proseHandler } from "./handlers/page/prose.tsx";
import { selectHandler } from "./handlers/page/select.tsx";
import { textareaHandler } from "./handlers/page/textarea.tsx";
import { typographyHandler } from "./handlers/page/typography.tsx";
import { rateLimitMiddleware } from "./middleware/rate-limit.ts";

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
app.use(rateLimitMiddleware);
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);
app.get("/assets", assetsHandler);
app.get("/brand/cloudensis", cloudensisHandler);
app.get("/components/button", buttonHandler);
app.get("/components/input", inputHandler);
app.get("/components/select", selectHandler);
app.get("/components/textarea", textareaHandler);
app.get("/icons", iconsHandler);
app.get("/styles/colors", colorsHandler);
app.get("/styles/prose", proseHandler);
app.get("/styles/typography", typographyHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
