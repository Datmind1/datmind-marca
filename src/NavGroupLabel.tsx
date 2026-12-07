// Etiqueta de un grupo del menú lateral: en versalitas, no en mayúsculas.
export default function NavGroupLabel({ children }: { children: string }) {
  return <p className="mb-1 px-3 text-[12px] font-medium tracking-wide text-ink-400 [font-variant:small-caps]">{children.toLowerCase()}</p>;
}
