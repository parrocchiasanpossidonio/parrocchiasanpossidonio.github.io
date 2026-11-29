import logoO from "../../../logo/logoO.png";

type Props = {
  className?: string;
};

export function LogoParrocchiaO({ className }: Props) {
  return <img src={logoO} alt="" aria-hidden="true" width={320} height={100} className={className} />;
}
