"use client"

import { useState } from "react"
import { FaFolder } from "react-icons/fa"
import { categories, projects, type Project, type ProjectCategory } from "@/data/projects"
import ProjectModal from "@/components/ProjectModal"
import ProjectImg from "@/components/ProjectImg"

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cover = project.images[0]
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex cursor-pointer flex-col text-left rounded-2xl overflow-hidden border border-foreground/10 bg-background shadow-sm transition hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-haspopup="dialog"
    >
      <div className="relative h-48 w-full overflow-hidden bg-foreground/5">
        {cover ? (
          <ProjectImg
            src={cover.src}
            alt={cover.alt}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FaFolder className="w-16 h-16 text-foreground/80" />
          </div>
        )}
        {project.status && (
          <span className="absolute top-3 left-3 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {project.status}
          </span>
        )}
        {project.images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-mono text-white">
            {project.images.length} imágenes
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-foreground/60 line-clamp-2">{project.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="rounded-full border border-foreground/15 px-2 py-0.5 text-xs text-foreground/70">
              {t}
            </span>
          ))}
        </div>
        <span className="mt-auto pt-1 text-sm font-medium text-accent group-hover:underline underline-offset-4">
          Ver detalles →
        </span>
      </div>
    </button>
  )
}

export default function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("games")
  const [openId, setOpenId] = useState<string | null>(null)

  const current = categories.find((c) => c.id === category)!
  // En cada pestaña van primero los proyectos cuya categoría principal es esa.
  const visible = projects
    .filter((p) => p.categories.includes(category))
    .sort((a, b) => Number(a.categories[0] !== category) - Number(b.categories[0] !== category))
  const openProject = projects.find((p) => p.id === openId) ?? null

  return (
    <section className="w-full py-10 bg-background" aria-labelledby="projects-title">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 mb-10 text-center">
        <h2 id="projects-title" className="text-2xl md:text-3xl font-bold tracking-tight">
          Mis Proyectos
        </h2>
        <p className="text-sm text-foreground/60 mt-2">{current.subtitle}</p>

        {/* Categorías */}
        <div
          role="tablist"
          aria-label="Categorías de proyectos"
          className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-foreground/10 p-1.5"
        >
          {categories.map((c) => {
            const active = c.id === category
            const count = projects.filter((p) => p.categories.includes(c.id)).length
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={active}
                aria-controls="projects-panel"
                onClick={() => setCategory(c.id)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                }`}
              >
                {c.label}
                <span className={`ml-1.5 text-xs ${active ? "opacity-80" : "opacity-50"}`}>{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <div
        id="projects-panel"
        role="tabpanel"
        aria-labelledby={`tab-${category}`}
        className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setOpenId(project.id)} />
        ))}
      </div>

      <ProjectModal project={openProject} onClose={() => setOpenId(null)} />
    </section>
  )
}
