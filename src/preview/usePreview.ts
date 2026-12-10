import { useContext } from 'react'
import { PreviewContext } from './previewContext'

export function usePreview() {
  const value = useContext(PreviewContext)
  if (!value) throw new Error('usePreview는 PreviewProvider 안에서만 사용할 수 있습니다.')
  return value
}
