import { useState, type ReactNode } from 'react'
import { PreviewContext } from './previewContext'

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [showApi, setShowApi] = useState(true)
  const [loggedIn, setLoggedIn] = useState(false)

  return (
    <PreviewContext.Provider
      value={{
        showApi,
        loggedIn,
        toggleApi: () => setShowApi((v) => !v),
        toggleLogin: () => setLoggedIn((v) => !v),
      }}
    >
      {children}
    </PreviewContext.Provider>
  )
}
