const brands = {
  expo: { src: "/logos/expo.svg", label: "Expo" },
  nextjs: { src: "/logos/nextdotjs.svg", label: "Next.js" },
  supabase: { src: "/logos/supabase.svg", label: "Supabase" },
  lightsail: { src: "/logos/aws-lightsail.svg", label: "AWS Lightsail" },
  lightspeed: { src: "/logos/lightspeed.svg", label: "Lightspeed" },
  tapmango: { src: "/logos/tapmango.png", label: "TapMango" },
  twilio: { src: "/logos/twilio.svg", label: "Twilio" },
  vercel: { src: "/logos/vercel.svg", label: "Vercel" },
} as const;

export type BrandName = keyof typeof brands;

type BrandLogoProps = {
  name: BrandName;
  size?: number;
};

export function BrandLogo({ name, size = 28 }: BrandLogoProps) {
  const brand = brands[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="brand-logo"
      src={brand.src}
      alt=""
      width={size}
      height={size}
    />
  );
}

export function LogoTile({ name }: { name: BrandName }) {
  return (
    <span className="logo-tile" title={brands[name].label}>
      <BrandLogo name={name} />
    </span>
  );
}
