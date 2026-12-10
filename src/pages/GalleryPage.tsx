import { useParams } from 'react-router'
import { GalleryBoard } from '../components/GalleryBoard'
import { GalleryHeader } from '../components/GalleryHeader'
import { sampleGalleries } from '../data/sample'
import { NotFoundPage } from './NotFoundPage'

export function GalleryPage() {
  const { galleryCode } = useParams()
  const gallery = sampleGalleries.find((g) => g.code === galleryCode)
  if (!gallery) return <NotFoundPage />

  return (
    <>
      <GalleryHeader gallery={gallery} />
      <GalleryBoard gallery={gallery} />
    </>
  )
}
