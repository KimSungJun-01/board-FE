import { Link, useParams } from 'react-router'
import { ApiTag } from '../components/ApiTag'
import { GalleryHeader } from '../components/GalleryHeader'
import { detailOf, sampleGalleries, samplePosts } from '../data/sample'
import { usePreview } from '../preview/usePreview'

// 글쓰기와 글 수정을 같이 쓰는 화면. postId가 있으면 수정 모드.
export function PostWritePage() {
  const { galleryCode, postId } = useParams()
  const { loggedIn } = usePreview()

  const gallery = sampleGalleries.find((g) => g.code === galleryCode)
  if (!gallery) return null

  const editing = postId !== undefined
  const summary = editing ? samplePosts.find((p) => p.id === Number(postId)) : undefined
  const post = summary ? detailOf(summary) : undefined

  return (
    <>
      <GalleryHeader gallery={gallery} />

      <section className="write">
        <h3>{editing ? '글 수정' : '글쓰기'}</h3>
        {editing && <ApiTag api="post" />}

        {!loggedIn && (
          <p className="notice">
            실제로는 로그인하지 않으면 로그인 화면으로 이동합니다. (상단 바에서 "로그인 상태로 보기"를 켜보세요)
          </p>
        )}

        <form onSubmit={(e) => e.preventDefault()}>
          <input className="write-title" placeholder="제목을 입력해 주세요." defaultValue={post?.title} />

          <div className="write-images">
            <label className="btn">
              이미지 첨부
              <input type="file" accept="image/*" multiple hidden />
            </label>
            <span className="muted">최대 10장, 장당 10MB</span>
            {post && post.images.length > 0 && (
              <ul className="write-image-list">
                {post.images.map((img) => (
                  <li key={img.id}>
                    <img src={img.imageUrl} alt={img.originalName} />
                    <button type="button" className="link-btn danger">
                      삭제
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <textarea className="write-content" rows={15} placeholder="내용을 입력해 주세요." defaultValue={post?.content} />

          <div className="write-actions">
            <Link to={editing ? `/galleries/${gallery.code}/posts/${postId}` : `/galleries/${gallery.code}`} className="btn">
              취소
            </Link>
            <ApiTag api={editing ? 'updatePost' : 'createPost'} />
            <button type="submit" className="btn btn-primary">
              {editing ? '수정' : '등록'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
