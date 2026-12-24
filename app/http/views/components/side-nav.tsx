import { nav } from "../../../lib/nav.ts";

type SideNavProps = {
  current?: string;
};

export function SideNav({ current }: SideNavProps) {
  return (
    <nav aria-label="ドキュメント" class="side-nav">
      {nav.map((group, index) => {
        const labelId = group.label ? `nav-${group.label}` : undefined;
        return (
          <div key={String(index)} class="group">
            {group.label && (
              <p id={labelId} class="group-label">
                {group.label}
              </p>
            )}
            <ul aria-labelledby={labelId}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={item.href === current ? "page" : undefined}
                    class="link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
