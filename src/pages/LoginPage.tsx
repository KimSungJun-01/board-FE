import { Link } from 'react-router'
import { ApiTag } from '../components/ApiTag'

export function LoginPage() {
  return (
    <section className="auth">
      <h2>로그인</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          이메일
          <input type="email" placeholder="test@test.com" />
        </label>
        <label>
          비밀번호
          <input type="password" />
        </label>
        <button type="submit" className="btn btn-primary btn-block">
          로그인
        </button>
        <ApiTag api="login" />
      </form>
      <p className="auth-foot">
        계정이 없나요? <Link to="/signup">회원가입</Link>
      </p>
    </section>
  )
}
