import { Link } from 'react-router'
import { ApiTag } from '../components/ApiTag'

export function SignupPage() {
  return (
    <section className="auth">
      <h2>회원가입</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          이메일
          <input type="email" placeholder="example@email.com" />
        </label>
        <label>
          비밀번호
          <input type="password" placeholder="8자 이상" />
        </label>
        <label>
          비밀번호 확인
          <input type="password" />
        </label>
        <label>
          닉네임
          <input placeholder="2~10자" />
        </label>
        <button type="submit" className="btn btn-primary btn-block">
          가입하기
        </button>
        <ApiTag api="signup" />
      </form>
      <p className="auth-foot">
        이미 계정이 있나요? <Link to="/login">로그인</Link>
      </p>
    </section>
  )
}
