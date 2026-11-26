import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio de Sethprie: proyectos, trayectoria y stack tecnológico.",
  alternates: { canonical: "/portfolio" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
