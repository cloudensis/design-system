import { LogoMark } from "./logo-mark.tsx";
import { LogoType } from "./logo-type.tsx";

type LogoLockupProps = {
  class?: string;
};

/** 大きさは font-size で変える。 */
export function LogoLockup({ class: className }: LogoLockupProps) {
  return (
    <span class={className ? `logo-lockup ${className}` : "logo-lockup"}>
      <LogoMark />
      <LogoType />
    </span>
  );
}
