import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="box not-found">
      <h2>페이지를 찾을 수 없습니다</h2>
      <Link to="/" className="btn">
        메인으로
      </Link>
    </section>
  )
}
