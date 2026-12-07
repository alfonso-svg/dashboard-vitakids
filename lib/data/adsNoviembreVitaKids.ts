// Resultados de Noviembre 2026 obtenidos via Meta API/MCP (1/11–30/11 · actualizado 7 dic 2026)
// Top 6 por gasto, solo campañas de conversión (Visitas al Perfil queda fuera).
// Ads con mismo nombre corriendo en varias campañas se consolidan (spend/compras/valor sumados, ctr ponderado por impresiones).
// Ad 23 y Ad 24: Advantage+ + Tráfico Caliente. Ad 29 BF: Tráfico Caliente + Advantage+ + Tráfico Frío. Ad 30 BF: Tráfico Caliente + Tráfico Frío.
// Fuera del top 6: Ad 4 Matteo ($38.37, 17 compras, ROAS 17.18), Ad 18 Catálogo Niñas ($37.30, 21, ROAS 12.53),
// Ad 13 Colegial ($27.75, 10), Ad 25 Carrusel Nene ($20.62, 4), Ad 26 Carrusel Nena ($12.24, 5), Ad 15 ($5.40, 1).

import type { AdResultVK } from "./adsJulioVitaKids"
export type { AdResultVK }

export const adsNoviembreVK: AdResultVK[] = [
  {
    name:    "Ad 23 · All Products V2",
    image:   "/VitaKids Ads/Ad 23 - Catálogo - All Products.png",
    spend:   364.30,
    ctr:       4.32,
    compras:    125,
    valor:  4607.70,
    roas:     12.65,
  },
  {
    name:    "Ad 24 · Catálogo · Nueva Colección",
    image:   "/VitaKids Ads/Ad 24 - Catálogo - Nva.png",
    spend:   270.23,
    ctr:       5.49,
    compras:    115,
    valor:  4176.10,
    roas:     15.45,
    nuevo:   true,
  },
  {
    name:    "Ad 22 · Catálogo Niños",
    image:   "/VitaKids Ads/Ad 22 Catalogo Niños.png",
    spend:   203.37,
    ctr:       3.84,
    compras:     61,
    valor:  1828.56,
    roas:      8.99,
  },
  {
    name:    "Ad 28 · Colección · Nene",
    image:   "/VitaKids Ads/Ad 28 - Colección Nene.png",
    spend:   125.19,
    ctr:       3.29,
    compras:     50,
    valor:  2025.79,
    roas:     16.18,
    nuevo:   true,
  },
  {
    name:    "Ad 30 · Colección · Black Friday",
    image:   "/VitaKids Ads/Ad 30 colección bf.png",
    spend:    79.89,
    ctr:       3.45,
    compras:     22,
    valor:   793.29,
    roas:      9.93,
    nuevo:   true,
  },
  {
    name:    "Ad 29 · Catálogo · Black Friday",
    image:   "/VitaKids Ads/Ad 29 - Catálogo BF.png",
    spend:    66.41,
    ctr:       2.62,
    compras:     43,
    valor:  1398.36,
    roas:     21.06,
    nuevo:   true,
  },
]
