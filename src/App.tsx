import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { ApiListPage } from './pages/ApiListPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PostDetailPage } from './pages/PostDetailPage'
import { PostWritePage } from './pages/PostWritePage'
import { SignupPage } from './pages/SignupPage'
import { PreviewProvider } from './preview/PreviewProvider'

export default function App() {
  return (
    <PreviewProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="galleries/:galleryCode" element={<GalleryPage />} />
            <Route path="galleries/:galleryCode/write" element={<PostWritePage />} />
            <Route path="galleries/:galleryCode/posts/:postId" element={<PostDetailPage />} />
            <Route path="galleries/:galleryCode/posts/:postId/edit" element={<PostWritePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route path="apis" element={<ApiListPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PreviewProvider>
  )
}
