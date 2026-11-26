"use client"

import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ChevronLeft, ChevronRight, X, ExternalLink, Lock } from "lucide-react"
import type { Project } from "@/data/projects"
import ProjectImg from "@/components/ProjectImg"

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [index, setIndex] = useState(0)

  // Al abrir otro proyecto, volver a la primera imagen.
  useEffect(() => setIndex(0), [project?.id])

  const images = project?.images ?? []
  const total = images.length
  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <Dialog.Root open={!!project} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 flex max-h-[92vh] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-foreground/15 bg-background text-foreground shadow-2xl focus:outline-none"
          onKeyDown={(e) => {
            if (total < 2) return
            if (e.key === "ArrowLeft") prev()
            if (e.key === "ArrowRight") next()
          }}
        >
          {project && (
            <>
              <Dialog.Close
                className="cursor-pointer absolute right-3 top-3 z-20 rounded-full bg-black/70 p-2 text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>

              <div
                className="overflow-y-auto"
                style={{ scrollbarColor: "rgb(255 255 255 / 0.2) transparent", scrollbarWidth: "thin" }}
              >
                {/* Galería */}
                {total > 0 && (
                  <div className="bg-black">
                    <div className="relative aspect-video w-full">
                      <ProjectImg
                        key={images[index].src}
                        src={images[index].src}
                        alt={images[index].alt}
                        sizes="(max-width: 896px) 100vw, 896px"
                        className="object-contain"
                      />
                      {total > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prev}
                            aria-label="Imagen anterior"
                            className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black"
                          >
                            <ChevronLeft className="h-6 w-6" />
                          </button>
                          <button
                            type="button"
                            onClick={next}
                            aria-label="Imagen siguiente"
                            className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black"
                          >
                            <ChevronRight className="h-6 w-6" />
                          </button>
                          <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-mono text-white">
                            {index + 1} / {total}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="px-4 py-2 text-xs text-white/60">{images[index].alt}</p>

                    {total > 1 && (
                      <div className="flex gap-2 overflow-x-auto px-4 pb-4" role="list" aria-label="Miniaturas">
                        {images.map((img, i) => (
                          <button
                            key={img.src}
                            type="button"
                            role="listitem"
                            onClick={() => setIndex(i)}
                            aria-label={`Ver imagen ${i + 1}: ${img.alt}`}
                            aria-current={i === index}
                            className={`relative h-14 w-24 flex-shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition ${
                              i === index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                            }`}
                          >
                            <ProjectImg src={img.src} alt="" sizes="96px" className="object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Detalles */}
                <div className="space-y-6 p-6 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground/60">
                      {project.date && <span>{project.date}</span>}
                      {project.status && (
                        <span className="rounded-full border border-accent/60 px-2 py-0.5 text-accent">{project.status}</span>
                      )}
                    </div>
                    <Dialog.Title className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">{project.title}</Dialog.Title>
                    <Dialog.Description className="mt-2 text-foreground/70">{project.tagline}</Dialog.Description>
                  </div>

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-foreground/10 p-4">
                      <dt className="text-xs font-mono uppercase tracking-wider text-foreground/50">Mi rol</dt>
                      <dd className="mt-1 font-medium">{project.role}</dd>
                    </div>
                    {project.team && (
                      <div className="rounded-xl border border-foreground/10 p-4">
                        <dt className="text-xs font-mono uppercase tracking-wider text-foreground/50">Equipo</dt>
                        <dd className="mt-1 font-medium">{project.team}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="space-y-3 text-foreground/80 leading-relaxed">
                    {project.description.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {project.highlights.length > 0 && (
                    <div>
                      <h3 className="text-sm font-mono uppercase tracking-wider text-foreground/50">Qué hice</h3>
                      <ul className="mt-3 space-y-2">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-foreground/80">
                            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-foreground/50">Tecnologías</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="rounded-full border border-foreground/15 px-3 py-1 text-sm text-foreground/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(project.links?.length || project.privateRepo) && (
                    <div className="flex flex-wrap items-center gap-3 border-t border-foreground/10 pt-6">
                      {project.links?.map((link) => {
                        const external = link.href.startsWith("http")
                        return (
                          <a
                            key={link.href}
                            href={link.href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 text-sm font-medium transition hover:border-accent hover:text-accent"
                          >
                            {link.label}
                            {external && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                          </a>
                        )
                      })}
                      {project.privateRepo && (
                        <span className="inline-flex items-center gap-1.5 text-sm text-foreground/50">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          Código privado
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
