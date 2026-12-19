import type { Child } from "hono/jsx";

export type IconProps = {
  class?: string;
  /** 省略すると装飾として扱う。 */
  label?: string;
};

type IconBaseProps = IconProps & {
  viewBox: string;
  children: Child;
};

/** 大きさは既定で 1rem 四方。class で上書きできる。 */
export function Icon({ class: className, label, viewBox, children }: IconBaseProps) {
  return (
    <svg
      class={className ? `icon ${className}` : "icon"}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      {children}
    </svg>
  );
}
