import Image from 'next/image'
import type { WorkPhoto } from '@/content/work'

export default function WorkImage({
  photo,
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: {
  photo: WorkPhoto
  priority?: boolean
  className?: string
  sizes?: string
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  )
}
