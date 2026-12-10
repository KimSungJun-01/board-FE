import { API, type ApiKey } from '../api/endpoints'
import { usePreview } from '../preview/usePreview'

// 화면에서 "여기에 이 API가 필요하다"를 보여주는 작은 태그.
// 상단 바의 "API 표시"를 끄면 사라진다.
export function ApiTag({ api }: { api: ApiKey }) {
  const { showApi } = usePreview()
  if (!showApi) return null

  const e = API[api]
  return (
    <span className={`api-tag api-${e.method.toLowerCase()}`} title={e.summary}>
      <b>{e.method}</b> {e.path}
      {e.auth && <em> 🔒</em>}
      {e.stage === '나중' && <em> (나중)</em>}
    </span>
  )
}
