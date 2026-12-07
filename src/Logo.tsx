// Logo de Datmind, el mismo del sitio: la cabecita (assets/cabeza.png, usada como
// máscara para tomar el color; clase .datmind-cabeza de marca.css) y "Datmind" en
// Latin Modern, con el nombre del producto debajo.
import { BRAND } from "./colors";

export function LogoMark({ className = "h-8 w-8", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      aria-hidden="true"
      className={`datmind-cabeza block shrink-0 ${className}`}
      style={{ background: tone === "light" ? "#ffffff" : BRAND.logo }}
    />
  );
}

export default function Logo({
  product,
  className = "",
  markClassName = "h-8 w-8",
  showWordmark = true,
  wordmarkFromSm = false,
  tone = "dark",
}: {
  product: string; // "Demand Engine", "Master Data Hub", "Maintenance Engine"…
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
  wordmarkFromSm?: boolean; // en la barra superior: en un celular, solo la cabecita
  tone?: "dark" | "light";
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className={markClassName} tone={tone} />
      {showWordmark && (
        <span className={`${wordmarkFromSm ? "hidden sm:flex" : "flex"} flex-col leading-none`}>
          <span className={`text-display text-[19px] ${tone === "light" ? "text-white" : "text-ink-900"}`}>Datmind</span>
          <span className={`mt-0.5 text-[11px] font-medium ${tone === "light" ? "text-brand-200" : "text-ink-500"}`}>{product}</span>
        </span>
      )}
    </span>
  );
}
