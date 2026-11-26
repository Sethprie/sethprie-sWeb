import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contenido",
  description: "Todo el contenido de Sethprie: streams, vídeos y redes sociales.",
  alternates: { canonical: "/contenido" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
