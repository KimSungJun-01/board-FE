import { Link } from 'react-router'
import type { Gallery } from '../types'
import { ApiTag } from './ApiTag'

export function GalleryHeader({ gallery }: { gallery: Gallery }) {
  return (
    <div className="gallery-header">
      <h2>
        <Link to={`/galleries/${gallery.code}`}>{gallery.name} 갤러리</Link>
      </h2>
      <p>{gallery.description}</p>
      <ApiTag api="gallery" />
    </div>
  )
}
