// 이 화면들이 필요로 하는 백엔드 API 목록.
// 지금은 실제로 호출하지 않는다. 화면에 "여기서 이 API가 필요하다"는 표시(ApiTag)와
// /apis 페이지의 목록을 만드는 데만 쓴다.

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

export interface Endpoint {
  method: HttpMethod
  path: string
  summary: string
  auth: boolean // 로그인(토큰)이 필요한지
  stage: 'MVP' | '나중'
  usedIn: string // 어느 화면에서 쓰는지
}

export const API = {
  signup: {
    method: 'POST',
    path: '/api/members',
    summary: '회원가입',
    auth: false,
    stage: 'MVP',
    usedIn: '회원가입',
  },
  login: {
    method: 'POST',
    path: '/api/auth/login',
    summary: '로그인 (Access/Refresh Token 발급)',
    auth: false,
    stage: 'MVP',
    usedIn: '로그인',
  },
  logout: {
    method: 'POST',
    path: '/api/auth/logout',
    summary: '로그아웃 (Refresh Token 무효화)',
    auth: true,
    stage: 'MVP',
    usedIn: '상단 헤더',
  },
  reissue: {
    method: 'POST',
    path: '/api/auth/reissue',
    summary: 'Access Token 재발급 (화면에 버튼은 없고, 토큰이 만료되면 자동 호출)',
    auth: false,
    stage: 'MVP',
    usedIn: '(모든 화면, 자동)',
  },
  me: {
    method: 'GET',
    path: '/api/members/me',
    summary: '내 정보 (헤더의 닉네임 표시)',
    auth: true,
    stage: 'MVP',
    usedIn: '상단 헤더',
  },
  galleries: {
    method: 'GET',
    path: '/api/galleries',
    summary: '갤러리 목록',
    auth: false,
    stage: 'MVP',
    usedIn: '상단 메뉴, 메인',
  },
  gallery: {
    method: 'GET',
    path: '/api/galleries/{code}',
    summary: '갤러리 정보 (이름, 설명)',
    auth: false,
    stage: 'MVP',
    usedIn: '갤러리, 글 상세, 글쓰기',
  },
  posts: {
    method: 'GET',
    path: '/api/galleries/{code}/posts?page&size&searchType&keyword',
    summary: '갤러리 글 목록 (페이징, 검색)',
    auth: false,
    stage: 'MVP',
    usedIn: '갤러리, 글 상세 아래 목록, 메인(최신글 5개)',
  },
  popularPosts: {
    method: 'GET',
    path: '/api/posts/popular?limit=10',
    summary: '전체 인기글 (조회수/추천 기준)',
    auth: false,
    stage: 'MVP',
    usedIn: '메인',
  },
  post: {
    method: 'GET',
    path: '/api/posts/{postId}',
    summary: '글 상세 (조회수 +1)',
    auth: false,
    stage: 'MVP',
    usedIn: '글 상세, 글 수정',
  },
  createPost: {
    method: 'POST',
    path: '/api/galleries/{code}/posts',
    summary: '글쓰기 (multipart: 제목, 내용, 이미지 최대 10장)',
    auth: true,
    stage: 'MVP',
    usedIn: '글쓰기',
  },
  updatePost: {
    method: 'PUT',
    path: '/api/posts/{postId}',
    summary: '글 수정 (작성자만)',
    auth: true,
    stage: 'MVP',
    usedIn: '글 수정',
  },
  deletePost: {
    method: 'DELETE',
    path: '/api/posts/{postId}',
    summary: '글 삭제 (작성자만)',
    auth: true,
    stage: 'MVP',
    usedIn: '글 상세',
  },
  comments: {
    method: 'GET',
    path: '/api/posts/{postId}/comments',
    summary: '댓글 목록 (답글 포함)',
    auth: false,
    stage: 'MVP',
    usedIn: '글 상세',
  },
  createComment: {
    method: 'POST',
    path: '/api/posts/{postId}/comments',
    summary: '댓글/답글 작성 (parentId가 있으면 답글)',
    auth: true,
    stage: 'MVP',
    usedIn: '글 상세',
  },
  deleteComment: {
    method: 'DELETE',
    path: '/api/comments/{commentId}',
    summary: '댓글 삭제 (작성자만, soft delete)',
    auth: true,
    stage: 'MVP',
    usedIn: '글 상세',
  },
  recommend: {
    method: 'POST',
    path: '/api/posts/{postId}/recommend',
    summary: '추천 (1인 1회)',
    auth: true,
    stage: '나중',
    usedIn: '글 상세',
  },
  notRecommend: {
    method: 'POST',
    path: '/api/posts/{postId}/not-recommend',
    summary: '비추천 (1인 1회)',
    auth: true,
    stage: '나중',
    usedIn: '글 상세',
  },
  conceptPosts: {
    method: 'GET',
    path: '/api/galleries/{code}/posts?type=concept',
    summary: '개념글 목록 (추천 수 기준)',
    auth: false,
    stage: '나중',
    usedIn: '갤러리 탭',
  },
} as const satisfies Record<string, Endpoint>

export type ApiKey = keyof typeof API
