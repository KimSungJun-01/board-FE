import { Link } from 'react-router'
import { ApiTag } from '../components/ApiTag'
import { PostTable } from '../components/PostTable'
import { popularPosts, postsOf, sampleGalleries } from '../data/sample'
import { formatListDate } from '../utils/format'

export function HomePage() {
  return (
    <div className="home">
      <section className="box">
        <div className="box-head">
          <h2>실시간 인기글</h2>
          <ApiTag api="popularPosts" />
        </div>
        <PostTable posts={popularPosts} showGallery />
      </section>

      <div className="home-grid">
        {sampleGalleries.map((g) => (
          <section className="box" key={g.code}>
            <div className="box-head">
              <h3>
                <Link to={`/galleries/${g.code}`}>{g.name} 갤러리</Link>
              </h3>
              <ApiTag api="posts" />
            </div>
            <ul className="latest-list">
              {postsOf(g.code)
                .slice(0, 5)
                .map((p) => (
                  <li key={p.id}>
                    <Link to={`/galleries/${g.code}/posts/${p.id}`}>{p.title}</Link>
                    {p.commentCount > 0 && <span className="reply-count">[{p.commentCount}]</span>}
                    <span className="muted">{formatListDate(p.createdAt)}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
