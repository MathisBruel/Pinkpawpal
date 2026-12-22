import type { Media } from '@/payload-types'

/** Version légère d’un logo : WebP 400 px (transparence gardée), sinon l’original. */
export const logoSrc = (media: Media) => (media.mimeType === 'image/svg+xml' ? media.url : media.sizes?.webp400?.url || media.url) ?? ''

type Props = {
  media: Media | number | null | undefined
  /** Attribut sizes, ex. « (min-width: 900px) 50vw, 100vw ». */
  sizes: string
  /** Image principale de la page : chargée en priorité, sans lazy. */
  priority?: boolean
  className?: string
  alt?: string
}

const widths = [400, 800, 1200, 1600] as const
type Format = 'avif' | 'webp' | 'jpg'

/**
 * <picture> AVIF → WebP → JPG avec srcset 400–1600 px, largeur et hauteur toujours déclarées
 * (pas de décalage de mise en page). Les logos PNG/SVG sont servis tels quels.
 */
export function Picture({ media, sizes, priority, className, alt }: Props) {
  if (!media || typeof media === 'number' || !media.url) return null
  const width = media.width ?? 1200
  const height = media.height ?? 1200
  const altText = alt ?? media.alt ?? ''

  const srcset = (format: Format) =>
    widths
      .map((w) => media.sizes?.[`${format}${w}` as keyof NonNullable<Media['sizes']>])
      .filter((s): s is { url: string; width: number } => Boolean(s?.url && s?.width))
      .map((s) => `${s.url} ${s.width}w`)
      // L’original est la plus grande taille disponible si aucune déclinaison ne l’égale.
      .concat(format === 'jpg' && media.mimeType === 'image/jpeg' ? [`${media.url} ${width}w`] : [])
      .join(', ')

  const common = {
    width,
    height,
    className,
    loading: priority ? ('eager' as const) : ('lazy' as const),
    decoding: 'async' as const,
    fetchPriority: priority ? ('high' as const) : undefined,
  }

  if (media.mimeType !== 'image/jpeg') {
    return <img src={media.url} alt={altText} {...common} />
  }

  const avif = srcset('avif')
  const webp = srcset('webp')
  const jpg = srcset('jpg')
  return (
    <picture>
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {webp && <source type="image/webp" srcSet={webp} sizes={sizes} />}
      <img src={media.url} alt={altText} srcSet={jpg || undefined} sizes={sizes} {...common} />
    </picture>
  )
}
