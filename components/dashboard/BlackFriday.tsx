"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BF_PERIODO, BF_TITULAR, BF_BAJADA, BF_KPIS, BF_EMBUDO,
  BF_POR_CAMPANA, BF_TOTAL, BF_CREATIVOS, type BfRow,
} from "@/lib/data/blackFriday"

function BfTable({ titulo, rows }: { titulo: string; rows: BfRow[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-100">
      <table className="w-full text-xs min-w-[640px]">
        <thead className="bg-gray-50/60 border-b border-gray-100">
          <tr>
            <th className="text-left  px-3 py-2.5 font-semibold text-gray-500">{titulo}</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Inversión</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Compras</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Ventas</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">ROAS</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">Costo/compra</th>
            <th className="text-right px-3 py-2.5 font-semibold text-gray-500">CTR</th>
          </tr>
        </thead>
        <tbody>
          {[...rows, BF_TOTAL].map(row => {
            const total = row === BF_TOTAL
            const cell = `px-3 py-2.5 text-right tabular-nums ${total ? "font-semibold text-gray-900" : "text-gray-600"}`
            return (
              <tr key={row.nombre} className={total ? "border-t-2 border-gray-100 bg-gray-50/40" : "border-t border-gray-50"}>
                <td className="px-3 py-2.5">
                  <span className={total ? "font-semibold text-gray-900" : "font-medium text-gray-700"}>{row.nombre}</span>
                  {row.detalle && <span className="ml-2 text-[11px] text-gray-400">{row.detalle}</span>}
                </td>
                <td className={cell}>{row.spend}</td>
                <td className={cell}>{row.compras}</td>
                <td className={cell}>{row.valor}</td>
                <td className={`${cell} ${total ? "" : "font-semibold text-gray-800"}`}>{row.roas}</td>
                <td className={cell}>{row.cpa}</td>
                <td className={cell}>{row.ctr}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function BlackFriday() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-1 pt-4 px-5">
        <CardTitle className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Black Friday · {BF_PERIODO}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5 pt-1 space-y-5">

        <div>
          <h3 className="text-lg font-bold text-gray-900 leading-snug">{BF_TITULAR}</h3>
          <p className="mt-1.5 text-sm text-gray-600 leading-relaxed max-w-3xl">{BF_BAJADA}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {BF_KPIS.map(k => (
            <div key={k.label} className="rounded-lg border border-gray-100 px-3 py-3">
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">{k.label}</p>
              <p className="mt-1 text-xl font-bold tabular-nums text-gray-900">{k.value}</p>
              {k.sub && <p className="mt-0.5 text-[11px] text-gray-500">{k.sub}</p>}
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_auto]">
          <div className="space-y-5 min-w-0">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Por campaña
              </p>
              <BfTable titulo="Campaña" rows={BF_POR_CAMPANA} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Embudo de los anuncios BF
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {BF_EMBUDO.map(p => (
                  <div key={p.paso} className="rounded-md bg-gray-50 px-3 py-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">{p.paso}</p>
                    <p className="text-base font-semibold tabular-nums text-gray-800">{p.valor}</p>
                    {p.tasa && <p className="text-[11px] text-gray-500">{p.tasa}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 lg:w-[320px] content-start">
            {BF_CREATIVOS.map(c => (
              <figure key={c.src} className="rounded-lg border border-gray-100 overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.label} className="w-full h-auto" />
                <figcaption className="px-2 py-1.5 text-[10px] text-gray-500 leading-tight">{c.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-gray-400">
          Fuente: Meta Ads, nivel anuncio. Solo días con inversión en anuncios BF; del 4 al 6 dic no hubo compras atribuidas.
        </p>
      </CardContent>
    </Card>
  )
}
