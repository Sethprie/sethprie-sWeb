import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta con Sethprie: redes sociales, Discord, email y más.",
  alternates: { canonical: "/contacto" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
