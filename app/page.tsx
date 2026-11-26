import HomePageContent from "@/components/HomePageContent"
import BlogPreview from "@/components/BlogPreview"
import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HomePageContent />
      <BlogPreview />
    </main>
  )
}
