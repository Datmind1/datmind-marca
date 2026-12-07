// Línea discreta que dice si la web habla con el motor de cálculo (punto verde o
// gris). Cada herramienta pone el texto de lo que su motor reconoce.
export default function EngineStatusLine({ online, children }: { online: boolean; children: React.ReactNode }) {
  return (
    <p
      className={`flex items-center gap-2 text-xs ${online ? "text-ink-500" : "text-ink-400"}`}
      data-testid="engine-status"
      data-state={online ? "online" : "offline"}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${online ? "bg-success-500" : "bg-ink-300"}`} aria-hidden="true" />
      {children}
    </p>
  );
}
