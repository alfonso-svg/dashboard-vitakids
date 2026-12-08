// Nueva colección vs Black Friday — noviembre 2026. Fuente: Meta API vía MCP, nivel anuncio (consultado 8 dic 2026).
// Compras = offsite_conversion_fb_pixel_purchase (mismo mapeo que dailyData).
// Nueva colección (modelos nuevos en el catálogo desde el 7 nov): Ad 24 Catálogo Nueva Colección (creado 13 nov),
//   Ad 28 Colección Nene, Ad 25 Carrusel Nva Nene y Ad 26 Carrusel Nva Nena (creados 23 nov).
// Black Friday: Ad 29 Catálogo BF + Ad 30 Colección BF (solo noviembre; el período completo BF llega al 3 dic).
// Catálogos generales: Ad 23 All Products V2, Ad 22 Catálogo Niños, Ad 14 Catálogo Niñas, Ad 13 Colegial
//   (muestran todo el catálogo, incluidos modelos nuevos; Meta no separa qué producto vendió cada uno).
// Otros: Ad 4 Matteo, Ad 15, Ad 20, Ad 21 y Visitas al Perfil.
// Períodos diarios calculados desde dailyData (vita-kids.ts).
// Septiembre: 283 compras · $9,932.99. Octubre: 115 compras · $2,885.86 (mes con caída de catálogo y checkout).

export const CVB_TITULAR =
  "El salto de noviembre vino de la nueva colección: el Black Friday aportó el 14% de las compras."

export const CVB_BAJADA =
  "Los modelos nuevos entraron al catálogo el 7 de noviembre. Entre el 7 y el 22, antes del Black Friday, las compras diarias pasaron de 6.3 a 13 con un 44% más de inversión, y el ROAS se triplicó (de 4.64x a 13.37x). En la semana de BF la inversión se duplicó: los anuncios de BF aportaron 8.1 compras por día y el resto de la cuenta, con la colección nueva, 20.4. En todo el mes, los anuncios de la nueva colección trajeron 174 compras, casi tres veces las 65 del Black Friday."

export type CvbGrupo = {
  grupo:   string
  detalle: string
  color:   string
  spend:   number
  compras: number
  valor:   number
}

export const CVB_GRUPOS: CvbGrupo[] = [
  { grupo: "Nueva colección",     detalle: "Ad 24, 28, 25 y 26",                  color: "#8B5CF6", spend: 428.28, compras: 174, valor: 6490.66 },
  { grupo: "Catálogos generales", detalle: "Ad 23, 22, 14 y 13 · todo el catálogo", color: "#c4b5fd", spend: 632.72, compras: 217, valor: 7177.64 },
  { grupo: "Black Friday",        detalle: "Ad 29 y Ad 30 BF",                    color: "#18181B", spend: 146.30, compras:  65, valor: 2191.65 },
  { grupo: "Otros",               detalle: "Ad 4, 15, 20, 21 y Visitas al Perfil", color: "#d1d5db", spend:  66.43, compras:  18, valor:  693.41 },
]

export type CvbEtapa = {
  etapa:      string
  fechas:     string
  comprasDia: string
  ventasDia:  string
  roas:       string
  cpa:        string
  nota?:      string
  destacado?: boolean
}

export const CVB_ETAPAS: CvbEtapa[] = [
  { etapa: "Antes de la colección", fechas: "1–6 nov",   comprasDia: "6.3",  ventasDia: "$115",   roas: "4.64x",  cpa: "$3.92", nota: "Inversión $24.80/día" },
  { etapa: "Nueva colección",       fechas: "7–22 nov",  comprasDia: "13.0", ventasDia: "$477",   roas: "13.37x", cpa: "$2.75", nota: "Inversión $35.70/día · sin Black Friday todavía", destacado: true },
  { etapa: "Colección + BF",        fechas: "23–30 nov", comprasDia: "28.5", ventasDia: "$1,028", roas: "14.85x", cpa: "$2.43", nota: "Inversión $69.21/día · BF: 8.1 compras/día, resto: 20.4" },
]

export const CVB_CRECIMIENTO =
  "Frente a septiembre, el último mes normal antes de la caída de octubre, noviembre sumó 191 compras y $6,620 en ventas. Aunque todas las compras de Black Friday fueran nuevas, explicarían como mucho un tercio de ese crecimiento (65 compras). Los anuncios de la nueva colección, que no existían en septiembre, trajeron 174 compras y $6,491: casi todo el aumento."
