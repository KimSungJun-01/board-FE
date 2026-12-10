// 모양만 보여주는 페이지 번호 (클릭해도 이동하지 않는다).
// 실제로는 GET 목록 API의 totalPages로 번호를 만들고, page 파라미터를 바꿔 다시 조회한다.
export function Pagination({ current = 1, totalPages = 23 }: { current?: number; totalPages?: number }) {
  const pages = Array.from({ length: Math.min(15, totalPages) }, (_, i) => i + 1)
  return (
    <div className="pagination">
      <button type="button">처음</button>
      <button type="button">이전</button>
      {pages.map((n) => (
        <button type="button" key={n} className={n === current ? 'active' : undefined}>
          {n}
        </button>
      ))}
      <button type="button">다음</button>
      <button type="button">끝</button>
    </div>
  )
}
