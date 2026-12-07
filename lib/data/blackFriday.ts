// Black Friday 2026 — Vita Kids. Fuente: Meta API vía MCP, nivel anuncio (actualizado 7 dic 2026).
// Período: 23 nov – 3 dic 2026 (días con gasto de los anuncios BF; sin compras atribuidas del 4 al 6 dic).
// Anuncios BF unificados: "Ad 29 - Catálogo - Black Friday" (Tráfico Caliente, Advantage+, Tráfico Frío)
// y "Ad 30 - Colección - Black Friday" (Tráfico Caliente, Tráfico Frío).
// Por anuncio: Ad 29 $79.55 · 46 compras · $1,484.47 (ROAS 18.66x) · Ad 30 $91.73 · 23 compras · $825.66 (ROAS 9.00x).
// Cuenta completa en el mismo período: $707.65 · 291 compras · $11,130.78 (ROAS 15.73x, CPA $2.43).

export const BF_PERIODO = "23 nov – 3 dic 2026"

export const BF_TITULAR =
  "Black Friday: 69 compras y $2,310.13 en ventas con $171.28 de inversión (ROAS 13.49x)."

export const BF_BAJADA =
  "Los anuncios de Black Friday corrieron en las tres campañas de conversión: Ad 29 (Catálogo) en Tráfico Caliente, Advantage+ y Tráfico Frío, y Ad 30 (Colección) en Tráfico Caliente y Tráfico Frío. En esos 11 días se llevaron el 24% de la inversión de la cuenta y trajeron el 24% de las compras, a $2.48 por compra. El catálogo fue la pieza más rentable: 46 compras con ROAS 18.66x, y en Advantage+ devolvió 29 compras con solo $37.84 ($1.30 por compra). La colección generó más carritos (438) pero cerró menos: 23 compras, ROAS 9.00x. El resto de la cuenta, empujado por la nueva colección, rindió algo más en los mismos días (ROAS 16.45x). Tráfico Frío casi no recibió presupuesto en los anuncios BF ($8.03) y no trajo compras."

export type BfKpi = { label: string; value: string; sub?: string }

export const BF_KPIS: BfKpi[] = [
  { label: "Inversión",        value: "$171.28",   sub: "24% de la cuenta en el período" },
  { label: "Compras",          value: "69",        sub: "24% de la cuenta" },
  { label: "Ventas",           value: "$2,310.13", sub: "21% de la cuenta" },
  { label: "ROAS",             value: "13.49x",    sub: "Resto de la cuenta: 16.45x" },
  { label: "Costo por compra", value: "$2.48",     sub: "Cuenta: $2.43" },
  { label: "CTR",              value: "2.87%" },
]

export const BF_EMBUDO: { paso: string; valor: string; tasa?: string }[] = [
  { paso: "Clics salientes",  valor: "3,357" },
  { paso: "Visitas a la web", valor: "3,119" },
  { paso: "Fichas vistas",    valor: "6,963" },
  { paso: "Carritos",         valor: "716", tasa: "10.3% de las fichas" },
  { paso: "Pagos iniciados",  valor: "228", tasa: "31.8% de los carritos" },
  { paso: "Compras",          valor: "69",  tasa: "30.3% de los pagos" },
]

export type BfRow = {
  nombre:  string
  detalle: string
  spend:   string
  compras: string
  valor:   string
  roas:    string
  cpa:     string
  ctr:     string
}

export const BF_POR_CAMPANA: BfRow[] = [
  { nombre: "Tráfico Caliente", detalle: "Ad 29 + Ad 30", spend: "$125.41", compras: "40", valor: "$1,583.30", roas: "12.62x", cpa: "$3.14", ctr: "3.75%" },
  { nombre: "Advantage+",       detalle: "Ad 29",         spend: "$37.84",  compras: "29", valor: "$726.83",   roas: "19.21x", cpa: "$1.30", ctr: "1.90%" },
  { nombre: "Tráfico Frío",     detalle: "Ad 29 + Ad 30", spend: "$8.03",   compras: "0",  valor: "$0.00",     roas: "—",      cpa: "—",     ctr: "2.13%" },
]

export const BF_TOTAL: BfRow = {
  nombre: "Total Black Friday", detalle: "", spend: "$171.28", compras: "69", valor: "$2,310.13", roas: "13.49x", cpa: "$2.48", ctr: "2.87%",
}

export const BF_CREATIVOS: { src: string; label: string }[] = [
  { src: "/VitaKids Ads/Ad 29 - Catálogo BF.png",  label: "Ad 29 · Catálogo · 46 compras · ROAS 18.66x" },
  { src: "/VitaKids Ads/Ad 30 colección bf.png",   label: "Ad 30 · Colección · 23 compras · ROAS 9.00x" },
]
