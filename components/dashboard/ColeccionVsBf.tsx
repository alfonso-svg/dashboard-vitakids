"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CVB_TITULAR, CVB_BAJADA, CVB_GRUPOS, CVB_ETAPAS, CVB_CRECIMIENTO,
} from "@/lib/data/coleccionVsBf"

const usd = (n: number) => {
  const [ent, dec] = n.toFixed(2).split(".")
  return "$" + ent.replace(/B(?=(d{3})+(?!d))/g, ",") + "." + dec
}
const pct = (n: number) => Math.round(n * 100) + "%"

function BarraReparto({ titulo, campo }: { titulo: string; campo: "compras" | "valor" }) {
  const total = CVB_GRUPOS.reduce((a, g) => a + g[campo], 0)
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{titulo}</p>
        <p className="text-[11px] text-gray-500 tabular-nums">
          {campo === "compras" ? `${total} compras` : usd(total)}
        </p>
      </div>
      <div className="flex h-7 w-full overflow-hidden rounded-md gap-[2px]">
        {CVB_GRUPOS.map(g => {
          const share = g[campo] / total
          return (
            <div
              key={g.grupo}
              className="flex items-center justify-center text-[11px] font-semibold tabular-nums"
              style={{
                width: `${share * 100}%`,
                backgroundColor: g.color,
                color: g.color === "#8B5CF6" || g.color === "#18181B" ? "#fff" : "#374151",
              }}
              title={`${g.grupo}: ${pct(share)}`}
            >
              {share >= 0.06 ? pct(share) : ""}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ColeccionVsBf() {
  const totalCompras = CVB_GRUPOS.reduce((a, g) => a + g.compras, 0)
  const totalValor = CVB_GRUPOS.reduce((a, g) => a + g.valor, 0)

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-1 pt-4 px-5">
        <CardTitle className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Nueva colección vs Black Friday · Noviembre 2026
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5 pt-1 space-y-5">

        <div>
          <h3 className="text-lg font-bold text-gray-900 leading-snug">{CVB_TITULAR}</h3>
          <p className="mt-1.5 text-sm text-gray-600 leading-relaxed max-w-3xl">{CVB_BAJADA}</p>
        </div>

        {/* Tres momentos del mes */}
        <div className="grid gap-3 md:grid-cols-3">
          {CVB_ETAPAS.map(e => (
            <div
              key={e.etapa}
              className={`rounded-lg px-4 py-3 border ${e.destacado ? "border-violet-300 bg-violet-50/60" : "border-gray-100"}`}
            >
              <div className="flex items-baseline justify-between">
                <p className={`text-xs font-semibold ${e.destacado ? "text-violet-700" : "text-gray-700"}`}>{e.etapa}</p>
                <p className="text-[11px] text-gray-400">{e.fechas}</p>
              </div>
              <p className="mt-1.5 text-2xl font-bold tabular-nums text-gray-900">
                {e.comprasDia}
                <span className="ml-1 text-xs font-medium text-gray-500">compras/día</span>
              </p>
              <p className="mt-0.5 text-xs text-gray-600 tabular-nums">
                {e.ventasDia}/día · ROAS {e.roas} · {e.cpa} por compra
              </p>
              {e.nota && <p className="mt-1.5 text-[11px] text-gray-500">{e.nota}</p>}
            </div>
          ))}
        </div>

        {/* Reparto del mes */}
        <div className="space-y-3">
          <BarraReparto titulo="Compras de noviembre por grupo de anuncios" campo="compras" />
          <BarraReparto titulo="Ventas de noviembre por grupo de anuncios" campo="valor" />
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {CVB_GRUPOS.map(g => (
              <span key={g.grupo} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: g.color }} />
                {g.grupo}
              </span>
            ))}
          </div>
        </div>

        {/* Tabla por grupo */}
        <div className="overflow-x-auto rounded-md border border-gray-100">
          <table className="w-full text-xs min-w-[640px]">
            <thead className="bg-gray-50/60 border-b border-gray-100">
              <tr>
                <th className="text-left  px-3 py-2.5 font-semibold text-gray-500">Grupo</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Inversión</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Compras</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">% compras</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Ventas</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">% ventas</th>
                <th className="text-right px-3 py-2.5 font-semibold text-gray-500">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {CVB_GRUPOS.map(g => (
                <tr key={g.grupo} className="border-t border-gray-50">
                  <td className="px-3 py-2.5">
                    <span className="inline-block h-2 w-2 rounded-sm mr-2 align-middle" style={{ backgroundColor: g.color }} />
                    <span className="font-medium text-gray-700">{g.grupo}</span>
                    <span className="ml-2 text-[11px] text-gray-400">{g.detalle}</span>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{usd(g.spend)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{g.compras}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums font-semibold text-gray-800">{pct(g.compras / totalCompras)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{usd(g.valor)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums font-semibold text-gray-800">{pct(g.valor / totalValor)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">
                    {g.spend > 0 ? (g.valor / g.spend).toFixed(2) + "x" : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Crecimiento vs octubre */}
        <div className="rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-700 leading-relaxed">
          {CVB_CRECIMIENTO}
        </div>

        <p className="text-[11px] text-gray-400">
          Fuente: Meta Ads, nivel anuncio, 1–30 nov 2026. Los catálogos generales muestran todo el catálogo, también los modelos
          nuevos; se dejan aparte porque Meta no separa qué productos vendió cada anuncio de catálogo.
        </p>
      </CardContent>
    </Card>
  )
}
