import { Link } from 'react-router'
import { sampleComments, sampleMember } from '../data/sample'
import { usePreview } from '../preview/usePreview'
import type { Comment } from '../types'
import { formatFullDate } from '../utils/format'
import { ApiTag } from './ApiTag'

function CommentItem({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) {
  const { loggedIn } = usePreview()
  const mine = loggedIn && comment.memberId === sampleMember.id && !comment.deleted

  return (
    <li className={isReply ? 'comment reply' : 'comment'}>
      <div className="comment-head">
        {isReply && <span className="reply-mark">ㄴ</span>}
        <strong>{comment.deleted ? '' : comment.authorNickname}</strong>
        <span className="comment-date">{formatFullDate(comment.createdAt)}</span>
        {!isReply && !comment.deleted && (
          <button type="button" className="link-btn">
            답글
          </button>
        )}
        {mine && (
          <>
            <button type="button" className="link-btn danger">
              삭제
            </button>
            <ApiTag api="deleteComment" />
          </>
        )}
      </div>
      <p className={comment.deleted ? 'comment-body deleted' : 'comment-body'}>
        {comment.deleted ? '삭제된 댓글입니다.' : comment.content}
      </p>
      {comment.replies.length > 0 && (
        <ul>
          {comment.replies.map((r) => (
            <CommentItem key={r.id} comment={r} isReply />
          ))}
        </ul>
      )}
    </li>
  )
}

export function CommentSection() {
  const { loggedIn } = usePreview()
  const count = sampleComments.reduce((n, c) => n + 1 + c.replies.length, 0)

  return (
    <section className="comments">
      <div className="comments-head">
        <h3>
          전체 댓글 <span className="reply-count">{count}</span>개
        </h3>
        <ApiTag api="comments" />
        <select defaultValue="asc">
          <option value="asc">등록순</option>
          <option value="desc">최신순</option>
        </select>
      </div>

      <ul className="comment-list">
        {sampleComments.map((c) => (
          <CommentItem key={c.id} comment={c} />
        ))}
      </ul>

      <div className="comment-form">
        {loggedIn ? (
          <>
            <textarea placeholder="댓글을 입력하세요" rows={3} />
            <div className="comment-form-actions">
              <ApiTag api="createComment" />
              <button type="button" className="btn btn-primary">
                등록
              </button>
            </div>
          </>
        ) : (
          <p className="muted">
            댓글을 쓰려면 <Link to="/login">로그인</Link>이 필요합니다.
          </p>
        )}
      </div>
    </section>
  )
}
