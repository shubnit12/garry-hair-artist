import Link from "next/link";

/** "GH" monogram in Playfair Display, echoing the reference's "AS" mark. */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${name} — home`}
      className={`inline-flex items-baseline font-heading text-[2.5rem] leading-none tracking-tight ${className}`}
    >
      {/* Playfair's own spacing (plus tracking-tight) already sets G and H close; no extra pull-in. */}
      <span aria-hidden="true">G</span>
      <span aria-hidden="true">H</span>
    </Link>
  );
}
