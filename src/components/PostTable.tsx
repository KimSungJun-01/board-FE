import { Link } from 'react-router'
import { sampleGalleries } from '../data/sample'
import type { PostSummary } from '../types'
import { formatListDate } from '../utils/format'

interface Props {
  posts: PostSummary[]
  currentPostId?: number
  showGallery?: boolean
}

export function PostTable({ posts, currentPostId, showGallery = false }: Props) {
  return (
    <table className="post-table">
      <thead>
        <tr>
          <th className="col-num">번호</th>
          {showGallery && <th className="col-gallery">갤러리</th>}
          <th>제목</th>
          <th className="col-writer">글쓴이</th>
          <th className="col-date">작성일</th>
          <th className="col-count">조회</th>
          <th className="col-count">추천</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((p) => (
          <tr key={p.id} className={p.id === currentPostId ? 'current' : undefined}>
            <td className="col-num">{p.id === currentPostId ? '▶' : p.id}</td>
            {showGallery && <td className="col-gallery">{sampleGalleries.find((g) => g.code === p.galleryCode)?.name}</td>}
            <td className="col-title">
              <Link to={`/galleries/${p.galleryCode}/posts/${p.id}`}>
                {p.hasImage && <span className="icon-img">🖼</span>}
                {p.title}
              </Link>
              {p.commentCount > 0 && <span className="reply-count">[{p.commentCount}]</span>}
            </td>
            <td className="col-writer">{p.authorNickname}</td>
            <td className="col-date">{formatListDate(p.createdAt)}</td>
            <td className="col-count">{p.viewCount}</td>
            <td className="col-count">{p.recommendCount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
