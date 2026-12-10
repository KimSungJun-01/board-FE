import { Link, useParams } from 'react-router'
import { ApiTag } from '../components/ApiTag'
import { CommentSection } from '../components/CommentSection'
import { GalleryBoard } from '../components/GalleryBoard'
import { GalleryHeader } from '../components/GalleryHeader'
import { detailOf, sampleGalleries, sampleMember, samplePosts } from '../data/sample'
import { usePreview } from '../preview/usePreview'
import { formatFullDate } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

export function PostDetailPage() {
  const { galleryCode, postId } = useParams()
  const { loggedIn } = usePreview()

  const gallery = sampleGalleries.find((g) => g.code === galleryCode)
  const summary = samplePosts.find((p) => p.id === Number(postId) && p.galleryCode === galleryCode)
  if (!gallery || !summary) return <NotFoundPage />

  const post = detailOf(summary)
  // 미리보기에서는 "로그인 상태"를 켜면 모든 글을 내 글처럼 보여준다 (수정/삭제 버튼 확인용)
  const mine = loggedIn

  return (
    <>
      <GalleryHeader gallery={gallery} />

      <article className="post">
        <header className="post-head">
          <h2>{post.title}</h2>
          <ApiTag api="post" />
          <div className="post-meta">
            <span>
              <strong>{post.authorNickname}</strong>
              {post.memberId === sampleMember.id && <span className="badge">고정닉</span>}
            </span>
            <span>{formatFullDate(post.createdAt)}</span>
            <span className="post-meta-right">
              조회 {post.viewCount} | 추천 {post.recommendCount} | 댓글 {post.commentCount}
            </span>
          </div>
        </header>

        <div className="post-body">
          {post.images.map((img) => (
            <img key={img.id} src={img.imageUrl} alt={img.originalName} />
          ))}
          <p className="post-content">{post.content}</p>
        </div>

        <div className="recommend">
          <button type="button" className="recommend-btn up">
            <span>{post.recommendCount}</span>
            추천
          </button>
          <button type="button" className="recommend-btn down">
            <span>0</span>
            비추천
          </button>
          <div className="recommend-api">
            <ApiTag api="recommend" />
            <ApiTag api="notRecommend" />
          </div>
        </div>

        {post.images.length > 0 && (
          <div className="attachments">
            <strong>원본 첨부파일 {post.images.length}</strong>
            <ul>
              {post.images.map((img) => (
                <li key={img.id}>{img.originalName}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="post-actions">
          <Link to={`/galleries/${gallery.code}`} className="btn">
            목록
          </Link>
          {mine && (
            <>
              <Link to={`/galleries/${gallery.code}/posts/${post.id}/edit`} className="btn">
                수정
              </Link>
              <button type="button" className="btn btn-danger">
                삭제
              </button>
              <ApiTag api="deletePost" />
            </>
          )}
        </div>
      </article>

      <CommentSection />

      <GalleryBoard gallery={gallery} currentPostId={post.id} />
    </>
  )
}
