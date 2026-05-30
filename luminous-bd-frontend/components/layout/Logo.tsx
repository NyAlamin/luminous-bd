import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-xl font-black text-base">
        L
      </div>
      <div className="leading-tight">
        <div className="text-sm font-bold text-text-primary">Luminous BD Ltd</div>
        <div className="text-[10px] text-text-secondary">Electric Mobility Solutions</div>
      </div>
    </Link>
  );
}