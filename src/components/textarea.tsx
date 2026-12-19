import type { JSX } from "hono/jsx";

type TextareaProps = JSX.IntrinsicElements["textarea"] & {
  class?: string;
};

export function Textarea({ class: className, children, ...props }: TextareaProps) {
  return (
    <textarea class={className ? `textarea ${className}` : "textarea"} {...props}>
      {children}
    </textarea>
  );
}
