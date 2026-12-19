import type { JSX } from "hono/jsx";

type InputProps = JSX.IntrinsicElements["input"] & {
  class?: string;
};

export function Input({ class: className, ...props }: InputProps) {
  return <input class={className ? `input ${className}` : "input"} {...props} />;
}
