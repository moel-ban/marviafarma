import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Inicio — Meravia Farma"
      className="inline-flex shrink-0 items-center gap-2.5 rounded-md"
    >
      <span aria-hidden className="grid size-9 place-items-center rounded-[0.7rem] bg-navy-900">
        <svg className="size-6" fill="none" viewBox="0 0 32 32">
          <path
            className="fill-green-500"
            d="M7 19.5C7 13.2 11.6 8.7 18.1 8.7H24v5.7h-5.6a5.2 5.2 0 0 0-5.2 5.2V25H7v-5.5Z"
          />
          <circle className="fill-cream-100" cx="21.4" cy="21.4" r="3.4" />
        </svg>
      </span>
      <span
        className={`text-[1.28rem] font-[720] tracking-[-0.045em] ${light ? "text-white" : "text-navy-950"}`}
      >
        Meravia Farma
      </span>
    </Link>
  );
}
