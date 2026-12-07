"use client";

// Enlace del menú lateral, igual en todas las herramientas: se resalta en azul
// suave cuando la ruta actual está dentro de él.
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  label,
  icon,
  exact = false,
}: {
  href: string;
  label: string;
  icon?: React.ReactNode;
  exact?: boolean; // la página de inicio de un área solo se resalta en sí misma
}) {
  const pathname = usePathname();
  const active = pathname === href || (!exact && href !== "/" && pathname.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
        active ? "bg-brand-50 text-brand-800 [&_svg]:text-brand-600" : "text-ink-700 hover:bg-ink-100 [&_svg]:text-ink-400"
      }`}
    >
      {icon}
      <span className="flex-1 truncate">{label}</span>
    </Link>
  );
}
