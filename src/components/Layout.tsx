import { Link, NavLink, Outlet } from 'react-router'
import { SITE_NAME, sampleGalleries, sampleMember } from '../data/sample'
import { usePreview } from '../preview/usePreview'
import { ApiTag } from './ApiTag'

export function Layout() {
  const { showApi, loggedIn, toggleApi, toggleLogin } = usePreview()

  return (
    <div className="page">
      {/* 미리보기 전용 바: 실제 서비스에는 없다 */}
      <div className="preview-bar">
        <span>화면 미리보기 (기능 없음)</span>
        <label>
          <input type="checkbox" checked={showApi} onChange={toggleApi} /> API 표시
        </label>
        <label>
          <input type="checkbox" checked={loggedIn} onChange={toggleLogin} /> 로그인 상태로 보기
        </label>
        <Link to="/apis">필요한 API 전체 목록 →</Link>
      </div>

      <header className="header">
        <div className="inner header-inner">
          <Link to="/" className="logo">
            {SITE_NAME}
          </Link>
          <form className="header-search" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="갤러리 & 통합검색" />
            <button type="submit">검색</button>
          </form>
          <div className="header-user">
            {loggedIn ? (
              <>
                <ApiTag api="me" />
                <strong>{sampleMember.nickname}</strong>님
                <button type="button" className="link-btn">
                  로그아웃
                </button>
                <ApiTag api="logout" />
              </>
            ) : (
              <>
                <Link to="/login">로그인</Link>
                <Link to="/signup">회원가입</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <nav className="gnb">
        <div className="inner gnb-inner">
          {sampleGalleries.map((g) => (
            <NavLink key={g.code} to={`/galleries/${g.code}`}>
              {g.name}
            </NavLink>
          ))}
          <ApiTag api="galleries" />
        </div>
      </nav>

      <main className="inner main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="inner">
          <p>{SITE_NAME} · 개인 학습 프로젝트</p>
        </div>
      </footer>
    </div>
  )
}
