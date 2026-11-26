// Proyectos del portafolio. Cada uno se abre en un modal con galería y detalles.
// Las imágenes locales viven en /public; las de itch.io se enlazan desde img.itch.zone.

export type ProjectCategory = "games" | "software" | "3d"

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  /** Categorías donde aparece; la primera es la principal. */
  categories: ProjectCategory[]
  /** Una línea para la tarjeta. */
  tagline: string
  /** Año o periodo, p. ej. "2026" o "Julio 2026". */
  date?: string
  /** Estado si no está terminado o publicado: "En desarrollo", "Próximamente en Google Play"… */
  status?: string
  /** Rol de Sethprie en el proyecto. */
  role: string
  /** Equipo, si fue un trabajo en grupo. */
  team?: string
  /** Párrafos de descripción para el modal. */
  description: string[]
  /** Lo que hice / logros, en viñetas. */
  highlights: string[]
  tech: string[]
  images: ProjectImage[]
  links?: ProjectLink[]
  /** Nota si el código no es público. */
  privateRepo?: boolean
}

export const categories: { id: ProjectCategory; label: string; subtitle: string }[] = [
  { id: "games", label: "Videojuegos", subtitle: "Juegos propios y de game jams" },
  { id: "software", label: "Web, móvil y sistemas", subtitle: "Sitios web, apps móviles, SaaS y backend" },
  { id: "3d", label: "3D", subtitle: "Modelado, renders y animación" },
]

export const projects: Project[] = [
  /* ===== VIDEOJUEGOS ===== */
  {
    id: "lets-save-marco",
    title: "Let's Save Marco!",
    categories: ["games"],
    tagline: "Acción cooperativa dentro del cuerpo humano, hecha en 48 horas en una game jam.",
    date: "Julio 2026",
    role: "Programación, modelado 3D y diseño de juego",
    team: "Equipo de 7 personas (Aria, Jand, Javor, raisak, apanaula, Tarave y Sethprie)",
    description: [
      "Juego de acción creado para Juntos: Game Jam for Venezuela Earthquake Relief, una jam benéfica de 48 horas organizada por Global Game Jam junto a World Food Program USA para apoyar a los afectados por el terremoto en Venezuela.",
      "El jugador controla a Paracetaman, un caballero que lucha contra un virus dentro del cuerpo de Marco, un niño enfermo, junto a Immunity y Serena. Cada personaje tiene un rol: Paracetaman combate cuerpo a cuerpo con espada y escudo, Immunity ataca a distancia y activa mecanismos, y Serena cura al equipo.",
      "Entré al equipo como modelador 3D y, en la recta final de la jam, también me sumé a la programación para llegar a tiempo con la entrega.",
    ],
    highlights: [
      "Modelado 3D de assets del juego.",
      "Programación de gameplay en Unreal Engine durante la fase final de la jam.",
      "Participación en el diseño de juego dentro de un equipo multidisciplinario de 7 personas.",
      "Entrega de un juego jugable para Windows en 48 horas.",
    ],
    tech: ["Unreal Engine", "Blender", "Game Design"],
    images: [
      { src: "https://img.itch.zone/aW1nLzI4ODMzNTY2LnBuZw==/original/Vv6NP0.png", alt: "Portada de Let's Save Marco!" },
      { src: "https://img.itch.zone/aW1nLzI4ODM1NjU2LnBuZw==/original/rV213o.png", alt: "Captura de Let's Save Marco!" },
      { src: "https://img.itch.zone/aW1nLzI4ODM3MzIzLmdpZg==/original/cXZ7Sw.gif", alt: "Gameplay de Let's Save Marco!: combate" },
      { src: "https://img.itch.zone/aW1nLzI4ODM3MzI4LmdpZg==/original/Owbo9X.gif", alt: "Gameplay de Let's Save Marco!: habilidades" },
      { src: "https://img.itch.zone/aW1nLzI4ODM3MzM3LmdpZg==/original/Axp1OT.gif", alt: "Gameplay de Let's Save Marco!: personajes" },
    ],
    links: [
      { label: "Jugar en itch.io", href: "https://ariarini.itch.io/lets-save-marco" },
      { label: "Ver la game jam", href: "https://itch.io/jam/juntos-game-jam-venezuela-earthquake-relief" },
    ],
  },
  {
    id: "searching-for-her",
    title: "Searching For Her",
    categories: ["games"],
    tagline: "Aventura de sigilo y puzles en la que debes evitar fantasmas para encontrar a tu hermana.",
    date: "Julio 2026",
    role: "Modelado 3D",
    team: "Autotelic Game Studio, Josep Dev y Sethprie",
    description: [
      "Aventura de sigilo y puzles en vertical, inspirada en Little Nightmares, creada en 48 horas para Juntos: Game Jam for Venezuela Earthquake Relief.",
      "Una hermana mayor busca a su hermana pequeña mientras evita a fantasmas que reaccionan al ruido. El jugador explora, resuelve puzles del entorno y lanza objetos para distraerlos.",
      "Mi aporte fue el modelado 3D de los assets del juego, integrados en Godot por el resto del equipo.",
    ],
    highlights: [
      "Modelado 3D de assets para un juego de ambientación de terror.",
      "Trabajo coordinado con otro equipo en paralelo dentro de la misma jam (participé en dos juegos a la vez).",
      "Entrega de un juego completo para Windows en 48 horas.",
    ],
    tech: ["Blender", "Godot"],
    images: [
      { src: "https://img.itch.zone/aW1nLzI4ODYzNDQ1LnBuZw==/original/Lk4BzY.png", alt: "Portada de Searching For Her" },
      { src: "https://img.itch.zone/aW1hZ2UvNDgzMzgwMC8yODg2MzQ1MS5wbmc=/original/QHPWic.png", alt: "Captura de Searching For Her" },
      { src: "https://img.itch.zone/aW1hZ2UvNDgzMzgwMC8yODg2MzQ1NC5wbmc=/original/Md%2BzBX.png", alt: "Captura de Searching For Her: exploración" },
      { src: "https://img.itch.zone/aW1hZ2UvNDgzMzgwMC8yODg2MzQ2NS5wbmc=/original/cBhbYN.png", alt: "Captura de Searching For Her: fantasmas" },
    ],
    links: [
      { label: "Jugar en itch.io", href: "https://autotelic-game-studio.itch.io/searching-for-her" },
      { label: "Ver la game jam", href: "https://itch.io/jam/juntos-game-jam-venezuela-earthquake-relief" },
    ],
  },
  {
    id: "the-awakening-of-the-vast",
    title: "The Awakening of the Vast",
    categories: ["games", "3d"],
    tagline: "JRPG de combate por turnos en Unreal Engine, con un alcance medido desde el principio.",
    status: "En desarrollo",
    role: "Desarrollo completo (proyecto personal)",
    description: [
      "Mi proyecto personal principal: un JRPG de combate por turnos en 3D desarrollado en Unreal Engine.",
      "Nació de Ritual Gaslight, un proyecto anterior con demasiado alcance para una sola persona. En lugar de abandonar el trabajo hecho, reutilicé su código y empecé un juego nuevo con un alcance medido desde el principio.",
      "Actualmente estoy terminando las mecánicas base; el siguiente objetivo es construir niveles y llegar a un vertical slice.",
    ],
    highlights: [
      "Diseño y programación de sistemas de juego (combate por turnos) en Unreal Engine.",
      "Reutilización del código de un prototipo anterior (Ritual Gaslight) como base del nuevo proyecto.",
      "Modelado de personajes en Blender.",
      "Gestión del alcance como desarrollador en solitario.",
    ],
    tech: ["Unreal Engine", "C++", "Blueprints", "Blender"],
    images: [
      { src: "/taotv-prota.png", alt: "Modelo del protagonista de The Awakening of the Vast (en progreso)" },
      { src: "/posts/segundo-post/ritualgaslight-unreal-engine.png", alt: "Prototipo previo (Ritual Gaslight) en Unreal Engine" },
      { src: "/posts/segundo-post/diseño-nivel-1-ritualgaslight-blender.png", alt: "Diseño de nivel en Blender del prototipo previo" },
    ],
    links: [{ label: "Leer la historia del proyecto", href: "/blog/segundo-post" }],
  },

  /* ===== WEB, MÓVIL Y SISTEMAS: productos propios primero ===== */
  {
    id: "scholenia",
    title: "Scholenia",
    categories: ["software"],
    tagline: "SaaS multimoneda de gestión de pagos para colegios y liceos en Venezuela.",
    date: "2026",
    status: "En desarrollo",
    role: "Arquitectura y desarrollo full stack",
    description: [
      "Scholenia es un SaaS para colegios y liceos privados de Venezuela. Cada institución tiene su propio subdominio (colegio.scholenia.com) y trabaja desde el navegador; el sitio principal (scholenia.com) es donde se compran y administran las licencias.",
      "El problema que resuelve es la inflación: las cuentas se llevan en una moneda base estable (por ejemplo, el dólar) y los pagos se pueden recibir en bolívares u otras monedas con la tasa del día. Así el colegio sabe cuánto ingresó realmente y cuánto perdió por devaluación.",
      "La información se organiza por año escolar, de modo que un nuevo periodo empieza sin arrastrar ni mezclar deudas anteriores.",
    ],
    highlights: [
      "Arquitectura multi-tenant: una base de datos compartida con los datos aislados por institución y un subdominio por cliente.",
      "Backend en ASP.NET Core con Entity Framework Core sobre PostgreSQL (Supabase), con migraciones controladas y pruebas del API.",
      "Dos frontends en Next.js: la app de cada colegio y el hub de licencias.",
      "Modelo de cobro multimoneda con moneda base, tasas del día y reportes de devaluación.",
      "Notificaciones automáticas a representantes por WhatsApp y correo (deudas, descuentos por pronto pago).",
      "Catálogo de grados basado en la Ley Orgánica de Educación de Venezuela.",
    ],
    tech: ["ASP.NET Core", "C#", "EF Core", "PostgreSQL", "Supabase", "Next.js", "TypeScript"],
    images: [
      { src: "/projects/scholenia/desktop.png", alt: "Portada de Scholenia" },
      { src: "/projects/scholenia/section-2.png", alt: "Funciones de Scholenia: pagos multimoneda y años escolares" },
      { src: "/projects/scholenia/section-3.png", alt: "Pasos para empezar a usar Scholenia" },
    ],
    links: [{ label: "Ver la web", href: "https://scholenia.com/" }],
    privateRepo: true,
  },
  {
    id: "scala",
    title: "Scala",
    categories: ["software"],
    tagline: "App de recetas para cocineros que recalcula los ingredientes según lo que tienes.",
    date: "2026",
    status: "Próximamente en Google Play",
    role: "Diseño y desarrollo completo",
    description: [
      "Scala es un recetario para Android e iPhone que se adapta a lo que tienes: \"hoy solo tengo 859 g de harina\" o \"quiero 12 bolas\", y la app recalcula todos los ingredientes sin modificar la receta guardada.",
      "Está pensada para el mercado de Estados Unidos, en inglés y español, con medidas de EE. UU. (tazas, cucharadas, onzas, con fracciones de cocina) o métricas. Para 131 ingredientes sabe cuánto pesa una taza, así que se puede escalar entre volumen y peso.",
      "Incluye cocinas compartidas para equipos, restaurantes o familias, con roles y reglas sobre quién añade o retira recetas.",
    ],
    highlights: [
      "App multiplataforma en Flutter con arquitectura por capas (modelos, lógica de escalado, datos, servicios y UI).",
      "Sincronización con Supabase y modo sin conexión: las recetas se guardan en el móvil y se suben al volver la conexión.",
      "Seguridad con Row Level Security y funciones en PostgreSQL; tests de las reglas de las cocinas contra Supabase.",
      "Historial de cambios por receta con opción de volver a cualquier versión.",
      "Monetización con AdMob (con consentimiento UMP) y compra única para quitar anuncios.",
      "Catálogo de 238 ingredientes con búsqueda que entiende variantes regionales.",
    ],
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "AdMob"],
    images: [
      { src: "/projects/scala/feature-graphic.png", alt: "Gráfico promocional de Scala" },
      { src: "/projects/scala/site-desktop.png", alt: "Web de Scala" },
      { src: "/projects/scala/site-features.png", alt: "Funciones de Scala" },
    ],
    links: [{ label: "Ver la web", href: "https://scala.sysmarch.com/" }],
    privateRepo: true,
  },

  {
    id: "uneti-estudiantil",
    title: "UNETI Estudiantil",
    categories: ["software"],
    tagline: "Web open source hecha por y para estudiantes de la UNETI: guías, noticias y recursos.",
    date: "2026",
    role: "Creador y mantenedor del proyecto",
    description: [
      "Proyecto de código abierto que reúne guías, noticias y recursos para estudiantes de la UNETI (Universidad Nacional Experimental de las Telecomunicaciones e Informática). Pensado para que cualquier estudiante pueda contribuir escribiendo una guía en Markdown, sin tocar código.",
      "Lo creé para ordenar en un solo lugar lo que a un estudiante nuevo le habría gustado saber desde el primer día: trámites, campus virtual, cómo organizar el semestre, citas en APA o una introducción a Git y GitHub.",
    ],
    highlights: [
      "Sitio estático con Astro: rápido, accesible y alojable sin coste.",
      "Colecciones de contenido tipadas (guías y noticias), etiquetas, RSS y sitemap con fecha de última modificación por artículo.",
      "Modo claro y oscuro, SEO técnico (canonical, Open Graph, datos estructurados) y página 404 sin indexar.",
      "Despliegue continuo en Vercel con GitHub Actions: solo publica los pushes del mantenedor; los PR de forks no acceden a secretos.",
      "Guía de contribución y plantillas para que otros estudiantes publiquen contenido.",
    ],
    tech: ["Astro", "TypeScript", "Markdown", "GitHub Actions", "Vercel"],
    images: [
      { src: "/projects/uneti/home.png", alt: "Portada de UNETI Estudiantil" },
      { src: "/projects/uneti/home-sections.png", alt: "Sección de canales oficiales de UNETI Estudiantil" },
      { src: "/projects/uneti/guia.png", alt: "Guía de introducción a Git y GitHub en UNETI Estudiantil" },
      { src: "/projects/uneti/og.png", alt: "Imagen para redes de UNETI Estudiantil" },
    ],
    links: [
      { label: "Ver la web", href: "https://uneti-web.vercel.app/" },
      { label: "Repositorio", href: "https://github.com/Sethprie/uneti-web" },
    ],
  },
  {
    id: "sysmarch",
    title: "Sysmarch",
    categories: ["software"],
    tagline: "Web bilingüe de mi marca de desarrollo web y sistemas.",
    date: "2026",
    role: "Desarrollo y diseño",
    description: [
      "Sitio de Sysmarch, la marca con la que ofrezco desarrollo web y de sistemas junto a otros desarrolladores.",
      "Es una landing bilingüe (inglés como idioma principal y español en /es) con servicios, tecnologías, equipo y planes de precios.",
    ],
    highlights: [
      "Internacionalización con dos layouts raíz (lang correcto por idioma), hreflang y sitemap con alternativas por idioma.",
      "SEO técnico: canonical por página, Open Graph e imágenes generadas en el build, datos estructurados de Organization.",
      "Sitio 100 % estático en Next.js, desplegado en Vercel.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    images: [{ src: "/projects/sysmarch/home.png", alt: "Portada de Sysmarch" }],
    links: [{ label: "Ver la web", href: "https://sysmarch.com/" }],
    privateRepo: true,
  },
  {
    id: "web-personal",
    title: "Mi web personal",
    categories: ["software"],
    tagline: "Portafolio y blog personal.",
    role: "Desarrollo y diseño",
    description: [
      "Este mismo sitio: mi portafolio, blog y página de contenido, con una estética oscura propia.",
    ],
    highlights: [
      "Blog en MDX con comentarios.",
      "Portafolio con proyectos por categoría y fichas de detalle.",
      "Metadatos y canonical por página para SEO.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX"],
    images: [{ src: "/ss_sethprie.png", alt: "Captura de la web de Sethprie" }],
    links: [
      { label: "Ver la web", href: "https://sethprie.com/" },
      { label: "Repositorio", href: "https://github.com/Sethprie/sethprie-sWeb" },
    ],
  },
  {
    id: "el-club-de-las-pizzas",
    title: "El Club de las Pizzas",
    categories: ["software"],
    tagline: "Web con menú para una pizzería.",
    role: "Desarrollo web (cliente)",
    description: ["Web para la pizzería El Club de las Pizzas, con su menú y datos de contacto."],
    highlights: ["Diseño responsive pensado para móvil.", "Desplegada en Vercel con dominio propio."],
    tech: ["Next.js", "React", "Tailwind CSS"],
    images: [{ src: "/ss_el-club-de-las-pizzas.png", alt: "Captura de la web de El Club de las Pizzas" }],
    links: [
      { label: "Ver la web", href: "https://clubpizzas.sysmarch.com/" },
      { label: "Repositorio", href: "https://github.com/Sethprie/el-club-de-las-pizzas" },
    ],
  },
  {
    id: "ebos-corporation",
    title: "Ebos Corporation",
    categories: ["software"],
    tagline: "Landing page para un estudio de arte y producción audiovisual.",
    role: "Desarrollo web (cliente)",
    description: ["Landing page para Ebos Corporation."],
    highlights: ["Landing responsive en Next.js.", "Desplegada en Vercel."],
    tech: ["Next.js", "Tailwind CSS"],
    images: [{ src: "/ss_ebos-corporation.png", alt: "Captura de la landing de Ebos Corporation" }],
    links: [
      { label: "Ver la web", href: "https://ebos-corporation.vercel.app/" },
      { label: "Repositorio", href: "https://github.com/Sethprie/EbosCorporation" },
    ],
  },
  {
    id: "apex-international-elite",
    title: "Apex International Elite",
    categories: ["software"],
    tagline: "Landing page corporativa.",
    role: "Desarrollo web (cliente)",
    description: ["Landing page para Apex International Elite."],
    highlights: ["Landing responsive en Next.js.", "Desplegada en Vercel."],
    tech: ["Next.js", "Tailwind CSS"],
    images: [{ src: "/ss_apex-international-elite.png", alt: "Captura de la landing de Apex International Elite" }],
    links: [
      { label: "Ver la web", href: "https://apex-international-elite.vercel.app/" },
      { label: "Repositorio", href: "https://github.com/Sethprie/Apex-International-Elite" },
    ],
  },

  /* ===== 3D ===== */
  {
    id: "duo-render",
    title: "Duolingo Character Render",
    categories: ["3d"],
    tagline: "Modelado y render de personaje en Blender.",
    role: "Modelado, materiales y render",
    description: ["Recreación en 3D del personaje de Duolingo, modelada y renderizada en Blender."],
    highlights: ["Modelado de personaje estilizado.", "Iluminación y render."],
    tech: ["Blender"],
    images: [{ src: "/ss_duo.png", alt: "Render 3D del personaje de Duolingo" }],
  },
  {
    id: "alien-animation",
    title: "Animación 3D",
    categories: ["3d"],
    tagline: "Animación de personaje en Blender.",
    role: "Modelado y animación",
    description: ["Animación de un personaje 3D realizada en Blender."],
    highlights: ["Animación de personaje.", "Iluminación y render."],
    tech: ["Blender"],
    images: [{ src: "/ss_alien.png", alt: "Fotograma de animación 3D en Blender" }],
  },
  {
    id: "truck-scene",
    title: "Escena 3D",
    categories: ["3d"],
    tagline: "Escena con vehículo modelada en Blender.",
    role: "Modelado, materiales y render",
    description: ["Escena 3D con un vehículo, modelada e iluminada en Blender."],
    highlights: ["Modelado de vehículo y entorno.", "Composición, iluminación y render."],
    tech: ["Blender"],
    images: [{ src: "/ss_truck.png", alt: "Escena 3D con un camión en Blender" }],
  },
]
