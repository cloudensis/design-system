import type { JSX } from "hono/jsx";

type Variants = {
  variant?: "default" | "outline";
  size?: "default" | "sm" | "icon";
};

type ButtonProps = JSX.IntrinsicElements["button"] &
  Variants & {
    class?: string;
  };

export function Button({
  variant = "default",
  size = "default",
  class: className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      class={className ? `button ${className}` : "button"}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {children}
    </button>
  );
}

type LinkButtonProps = JSX.IntrinsicElements["a"] &
  Variants & {
    class?: string;
  };

/** 無効にするときは href を外し、aria-disabled="true" を付ける。 */
export function LinkButton({
  variant = "default",
  size = "default",
  class: className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      class={className ? `not-prose button ${className}` : "not-prose button"}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {children}
    </a>
  );
}
