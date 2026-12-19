type LogoTypeProps = {
  class?: string;
};

export function LogoType({ class: className }: LogoTypeProps) {
  return <span class={className ? `logo-type ${className}` : "logo-type"}>cloudensis</span>;
}
