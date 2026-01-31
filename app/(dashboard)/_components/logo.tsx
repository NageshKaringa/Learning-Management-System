import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="relative h-9 w-9 overflow-hidden rounded-xl border bg-white shadow-sm">
        <Image
          fill
          alt="logo"
          src="/logo.svg"
          className="object-contain p-1.5"
          priority
        />
      </div>

      <div className="leading-tight">
        <div className="text-sm font-semibold text-slate-900">LMS</div>
        <div className="text-xs text-slate-500">Learning platform</div>
      </div>
    </Link>
  );
};
