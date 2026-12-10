import { API, type Endpoint } from '../api/endpoints'

// 화면들이 필요로 하는 API 전체 목록 (백엔드 작업 체크리스트로 쓴다)
export function ApiListPage() {
  const list: Endpoint[] = Object.values(API)

  return (
    <section className="box">
      <div className="box-head">
        <h2>필요한 API 목록 ({list.length}개)</h2>
      </div>
      <p className="muted api-list-desc">🔒 = 로그인 필요 · "나중" = MVP 이후 단계</p>
      <table className="api-table">
        <thead>
          <tr>
            <th>단계</th>
            <th>메서드</th>
            <th>경로</th>
            <th>설명</th>
            <th>인증</th>
            <th>사용 화면</th>
          </tr>
        </thead>
        <tbody>
          {list.map((e) => (
            <tr key={e.method + e.path} className={e.stage === '나중' ? 'later' : undefined}>
              <td>{e.stage}</td>
              <td>
                <span className={`api-tag api-${e.method.toLowerCase()}`}>
                  <b>{e.method}</b>
                </span>
              </td>
              <td className="mono">{e.path}</td>
              <td>{e.summary}</td>
              <td>{e.auth ? '🔒' : ''}</td>
              <td>{e.usedIn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
