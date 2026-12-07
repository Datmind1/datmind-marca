// Los colores de la marca en hexadecimal, para lo que no puede leer variables de
// CSS (los gráficos dibujan SVG con atributos). Son los mismos de marca.css; la
// prueba tests/marca.test.mjs falla si se separan.

// Series de un gráfico: en este orden, nunca en ciclo. Una quinta serie no
// inventa un color: se agrupa en "Otros" o se parte en varios gráficos.
// Validado con el método de visualización (contraste y daltonismo, 07/12/2026):
// el amarillo queda bajo 3:1 contra blanco, así que va siempre con etiqueta o tabla.
export const SERIES = ["#2f6bff", "#e5672a", "#0e9f8e", "#d2a106"] as const;

// Para una comparación contra una referencia (presupuesto, plan): gris, no un color de serie.
export const REFERENCE = "#94a1b2";

// Lo que rodea al dato.
export const CHART = {
  grid: "#dde3ea", // ink-200
  axis: "#c3ccd7", // ink-300
  tick: "#6b7a8d", // ink-500
  tickMuted: "#94a1b2", // ink-400
  label: "#34465c", // ink-700
  surface: "#ffffff",
  background: "#f8f9fb", // ink-50
} as const;

export const BRAND = {
  navy: "#0b1b2b", // ink-900, color del tema del navegador
  blue: "#2f6bff", // brand-600
  blueLight: "#cbdaff", // brand-200, relleno suave de una figura seleccionada
  logo: "#0c3b5d", // la cabecita, como en el sitio
} as const;
