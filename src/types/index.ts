// 백엔드 API 응답 모양을 미리 정해둔 타입.
// 실제 API를 만들 때 이 타입과 응답 JSON이 같도록 맞춘다.

export interface Member {
  id: number
  email: string
  nickname: string
}

export interface Gallery {
  id: number
  code: string // URL에 쓰는 영문 코드 (예: programming)
  name: string
  description: string
}

export interface PostSummary {
  id: number // 글 번호 = post.id
  galleryCode: string
  title: string
  authorNickname: string
  commentCount: number
  viewCount: number
  recommendCount: number
  hasImage: boolean
  createdAt: string // ISO-8601 (예: 2026-12-10T14:30:00)
}

export interface PostImage {
  id: number
  imageUrl: string
  originalName: string
}

export interface PostDetail extends PostSummary {
  memberId: number
  content: string
  images: PostImage[]
  updatedAt: string
}

export interface Comment {
  id: number
  postId: number
  parentId: number | null // null이면 댓글, 값이 있으면 답글
  memberId: number
  authorNickname: string
  content: string
  deleted: boolean // soft delete: 답글이 달린 댓글은 "삭제된 댓글입니다"로 표시
  createdAt: string
  replies: Comment[]
}

// Spring Data의 Page 응답과 같은 모양 (page는 1부터 시작)
export interface Page<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}
