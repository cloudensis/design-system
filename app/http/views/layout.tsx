import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { LogoLockup } from "../../../src/brand/cloudensis/logo-lockup.tsx";
import { Button } from "../../../src/components/button.tsx";
import { MenuIcon } from "../../../src/icons/menu.tsx";
import { XIcon } from "../../../src/icons/x.tsx";
import { siteName, siteUrl } from "../../lib/site.ts";
import { SideNav } from "./components/side-nav.tsx";
import globalHref from "./global.css?url";

type Props = {
  /** ページの見出し。title 要素ではサイト名を後ろに付ける。 */
  title: string;
  description: string;
  /** サイドメニューで現在のページを示すためのパス */
  path?: string;
  noindex?: boolean;
  children: Child;
};

export function Layout({ title, description, path, noindex, children }: Props) {
  const fullTitle = title === siteName ? siteName : `${title} | ${siteName}`;
  const ogImageUrl = new URL("/ogp.png", siteUrl).toString();

  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{fullTitle}</title>
          <meta name="description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={fullTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={ogImageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta name="twitter:card" content="summary_large_image" />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="apple-touch-icon" href="/logo.png" />
          <link rel="stylesheet" href={globalHref} />
        </head>
        <body class="layout">
          <header class="header">
            <Button
              type="button"
              variant="outline"
              size="icon"
              popovertarget="mobile-nav"
              aria-label="メニュー"
              class="menu-button"
            >
              <MenuIcon />
            </Button>
            <a href="/" class="home">
              <LogoLockup class="logo" />
              <span class="home-label">design system</span>
            </a>
          </header>

          <div id="mobile-nav" popover="auto" class="mobile-nav">
            <header class="mobile-nav-header">
              <Button
                type="button"
                variant="outline"
                size="icon"
                popovertarget="mobile-nav"
                popovertargetaction="hide"
                aria-label="閉じる"
              >
                <XIcon />
              </Button>
            </header>
            <div class="mobile-nav-body">
              <SideNav current={path} />
            </div>
          </div>

          <div class="container">
            <aside class="sidebar">
              <SideNav current={path} />
            </aside>
            <main class="main">
              <div class="content">
                <h1 class="title">{title}</h1>
                {children}
              </div>
            </main>
          </div>
        </body>
      </html>
    </>
  );
}
