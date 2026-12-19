import { Icon, type IconProps } from "../../icons/icon.tsx";
import { cn } from "../../lib/utils.ts";
import styles from "./logo.module.css";

export function LogoMark({ class: className, ...props }: IconProps) {
  return (
    <Icon viewBox="0 0 42 24" class={cn(styles.mark, className)} {...props}>
      <path d="M1 23C1 14 8 11 11 11C12 4.2 17 1 22 1C27 1 30.8 4 32.8 9C37.8 8.6 41 12 41 16C41 20 38 23 34 23C34 23 25.3334 23 23 23V15" />
      <circle cx="23" cy="15" r="3" fill="currentColor" stroke="none" />
    </Icon>
  );
}
