import { LogoLockup } from "../../../../src/brand/cloudensis/logo-lockup.tsx";
import { LogoMark } from "../../../../src/brand/cloudensis/logo-mark.tsx";
import { LogoType } from "../../../../src/brand/cloudensis/logo-type.tsx";
import { Layout } from "../layout.tsx";

const logos = [
  {
    name: "LogoMark",
    file: "logo-mark",
    sample: <LogoMark label="cloudensis" />,
  },
  {
    name: "LogoType",
    file: "logo-type",
    sample: <LogoType class="brand-logo-type" />,
  },
  {
    name: "LogoLockup",
    file: "logo-lockup",
    sample: (
      <div class="brand-lockups">
        <div>
          <LogoLockup />
        </div>
        <div>
          <LogoLockup class="brand-large-lockup" />
        </div>
      </div>
    ),
  },
];

export function CloudensisPage() {
  return (
    <Layout path="/brand/cloudensis" title="cloudensis" description="cloudensis のロゴ">
      <div class="sections">
        {logos.map((logo) => (
          <section key={logo.name} class="section">
            <h2 class="heading-3">{logo.name}</h2>
            <p class="path">@cloudensis/design-system/brand/cloudensis/{logo.file}</p>
            <div class="preview brand-sample">{logo.sample}</div>
          </section>
        ))}
      </div>
    </Layout>
  );
}
