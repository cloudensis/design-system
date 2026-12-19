import type { JSX } from "hono/jsx";

type SelectProps = JSX.IntrinsicElements["select"] & {
  class?: string;
};

export function Select({ class: className, children, ...props }: SelectProps) {
  return (
    <select class={className ? `select ${className}` : "select"} {...props}>
      {children}
    </select>
  );
}
