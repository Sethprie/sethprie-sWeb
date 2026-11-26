import Image from "next/image"

// Las imágenes remotas (itch.io) se muestran con <img>; las locales con next/image.
// El contenedor padre debe tener `position: relative` y tamaño definido.
export default function ProjectImg({
  src,
  alt,
  className,
  sizes,
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
}) {
  if (src.startsWith("http")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full ${className ?? ""}`} />
  }
  return <Image src={src} alt={alt} fill sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"} className={className} />
}
