import { Link } from 'react-router'
import { postsOf } from '../data/sample'
import type { Gallery } from '../types'
import { ApiTag } from './ApiTag'
import { Pagination } from './Pagination'
import { PostTable } from './PostTable'

// 갤러리 글 목록 + 탭 + 검색 + 글쓰기 버튼. 갤러리 화면과 글 상세 아래에서 같이 쓴다.
export function GalleryBoard({ gallery, currentPostId }: { gallery: Gallery; currentPostId?: number }) {
  const posts = postsOf(gallery.code)

  return (
    <section className="board">
      <div className="board-top">
        <div className="tabs">
          <button type="button" className="active">
            전체글
          </button>
          <button type="button">개념글</button>
          <ApiTag api="conceptPosts" />
        </div>
        <Link to={`/galleries/${gallery.code}/write`} className="btn btn-primary">
          글쓰기
        </Link>
      </div>

      <ApiTag api="posts" />
      <PostTable posts={posts} currentPostId={currentPostId} />

      <div className="board-bottom">
        <Pagination />
        <form className="board-search" onSubmit={(e) => e.preventDefault()}>
          <select defaultValue="title_content">
            <option value="title_content">제목+내용</option>
            <option value="title">제목</option>
            <option value="content">내용</option>
            <option value="author">글쓴이</option>
          </select>
          <input placeholder="검색어 입력" />
          <button type="submit" className="btn">
            검색
          </button>
        </form>
      </div>
    </section>
  )
}
