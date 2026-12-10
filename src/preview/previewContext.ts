import { createContext } from 'react'

// 화면 미리보기용 설정 (실제 기능이 아님)
// - showApi: 화면 곳곳에 필요한 API 태그를 보여줄지
// - loggedIn: 로그인한 상태의 화면을 보여줄지 (실제 로그인은 없다)
export interface PreviewState {
  showApi: boolean
  loggedIn: boolean
  toggleApi: () => void
  toggleLogin: () => void
}

export const PreviewContext = createContext<PreviewState | null>(null)
