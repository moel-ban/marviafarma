import Link from "next/link";
import Image from "next/image";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Inicio — Saludonnet"
      className="inline-flex shrink-0 items-center gap-2.5 rounded-md"
    >
      <Image
        src="/images/saludonnet-logo.png"
        alt=""
        aria-hidden
        width={36}
        height={36}
        priority
        className="size-9 rounded-[0.7rem] object-contain"
      />
      <span
        className={`text-[1.28rem] font-[720] tracking-[-0.045em] ${light ? "text-white" : "text-navy-950"}`}
      >
        Saludonnet
      </span>
    </Link>
  );
}
