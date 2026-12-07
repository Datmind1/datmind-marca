# Marca Datmind

La marca común de las herramientas de Datmind (Demand Engine, Master Data Hub, Maintenance Engine y las que vengan), la misma del sitio de Datmind: neutros fríos con base azul marino, azul Datmind, títulos en Latin Modern y la cabecita como logo.

Una herramienta no define colores, letra ni logo propios: los toma de aquí. Cambiar la marca es sacar una versión nueva de este paquete y subir el número en cada herramienta.

## Qué trae

| Pieza | Para qué |
|---|---|
| `marca.css` | Colores (`ink`, `brand`, estados, series), sombras, Latin Modern, `.text-display` y la máscara del logo |
| `Logo` | La cabecita y "Datmind" con el nombre del producto (`<Logo product="Demand Engine" />`) |
| `NavLink`, `NavGroupLabel` | Enlace y etiqueta de grupo del menú lateral |
| `EngineStatusLine` | La línea discreta de "motor conectado" |
| `colors` | Los mismos colores en hexadecimal, para los gráficos (series en orden fijo, neutros) |
| `icons/` | Íconos de la app (`icon.png`, `apple-icon.png`, los de la app instalable) |

## Cómo se usa

1. Instalar fijando versión: `"@datmind/marca": "github:Datmind1/datmind-marca#v1.0.0"`.
2. En `next.config.ts`: `transpilePackages: ["@datmind/marca"]`.
3. En `globals.css`, después de Tailwind: `@import "@datmind/marca/marca.css";`
4. Copiar `icons/icon.png` y `icons/apple-icon.png` a `src/app/` (Next los toma de ahí). La prueba de marca de cada herramienta revisa que sean idénticos a los de este paquete.

## Paleta de gráficos

Cuatro series en orden fijo (azul Datmind, naranja, verde azulado, amarillo), validadas para contraste y daltonismo. Los verdes, ámbar y rojos de estado no se usan como serie. El amarillo queda bajo 3:1 contra blanco: siempre con etiqueta o tabla.

## Pruebas

`npm test` revisa que `marca.css` y `colors.ts` digan lo mismo y que los archivos que pide existan.
