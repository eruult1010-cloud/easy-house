import Image from "next/image";
export default function Logo({ size = 44, className = "" }: { size?: number; className?: string }) {
  return <Image src="/logo-round.jpg" alt="EASY HOUSE лого" width={size} height={size} className={`rounded-full ${className}`} priority />;
}
