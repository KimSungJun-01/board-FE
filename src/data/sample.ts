// 화면을 눈으로 보기 위한 고정 샘플 데이터.
// API 호출을 흉내 내지 않는다. 백엔드가 생기면 이 파일 대신 실제 API 응답을 쓴다.

import type { Comment, Gallery, Member, PostDetail, PostSummary } from '../types'

export const SITE_NAME = '보드갤러리'

export const sampleMember: Member = { id: 1, email: 'test@test.com', nickname: '테스트유저' }

export const sampleGalleries: Gallery[] = [
  { id: 1, code: 'programming', name: '프로그래밍', description: '개발, 코딩, IT 이야기' },
  { id: 2, code: 'baseball', name: '야구', description: '국내외 야구 이야기' },
  { id: 3, code: 'game', name: '게임', description: 'PC, 콘솔, 모바일 게임 이야기' },
]

const TITLES: Record<string, string[]> = {
  programming: [
    '스프링 트랜잭션 readOnly 꼭 붙여야 함?',
    'JPA N+1 문제 해결 어떻게 함',
    '신입 포트폴리오 뭐 만들지 추천좀',
    'Docker 처음 써보는데 컨테이너랑 이미지 차이가 뭐임',
    'JWT 리프레시 토큰 어디에 저장함?',
    '코테 준비 하루에 몇 문제씩 푸냐',
    '레이어드 vs 헥사고날 뭐가 나음',
    'Redis 캐시 만료 전략 질문',
    'AWS 요금 폭탄 맞은 썰',
    '인텔리제이 단축키 추천',
  ],
  baseball: [
    '오늘 경기 직관 후기',
    '이번 시즌 신인왕 누구 예상함',
    '스토브리그 FA 정리',
    '선발 로테이션 너무 불안하다',
    '역대 최고의 유격수는?',
    '야구장 먹거리 추천',
    '내일 선발 발표 떴다',
    '이 투수 구속 실화냐',
  ],
  game: [
    '이번 패치 밸런스 어떰',
    '주말에 할 인디게임 추천',
    '스팀 겨울 세일 언제임',
    '랭크 연패 탈출하는 법',
    '콘솔 vs PC 뭐 살까',
    '신작 출시일 확정됐네',
    '이 보스 공략 아는 사람',
    '레트로 게임 수집하는 사람 있냐',
  ],
}

const NICKNAMES = ['테스트유저', '코딩하는곰', '야구광', '게임중독', 'ㅇㅇ', '자바지옥', '스프링봄', '직관러', '밤샘개발자']

// 기준 시각에서 일정 간격으로 거슬러 올라가며 고정된 글 목록을 만든다.
const BASE_TIME = new Date('2026-12-10T18:00:00').getTime()

function buildPosts(): PostSummary[] {
  const posts: PostSummary[] = []
  let id = 1000
  for (let i = 0; i < 60; i++) {
    const gallery = sampleGalleries[i % sampleGalleries.length]
    const titles = TITLES[gallery.code]
    posts.push({
      id: id--,
      galleryCode: gallery.code,
      title: titles[Math.floor(i / 3) % titles.length],
      authorNickname: NICKNAMES[i % NICKNAMES.length],
      commentCount: (i * 7) % 13,
      viewCount: 30 + ((i * 97) % 900),
      recommendCount: (i * 5) % 17,
      hasImage: i % 4 === 0,
      createdAt: new Date(BASE_TIME - i * 47 * 60 * 1000).toISOString(),
    })
  }
  return posts
}

export const samplePosts: PostSummary[] = buildPosts()

export function postsOf(galleryCode: string): PostSummary[] {
  return samplePosts.filter((p) => p.galleryCode === galleryCode)
}

export const popularPosts: PostSummary[] = [...samplePosts]
  .sort((a, b) => b.viewCount - a.viewCount)
  .slice(0, 10)

function placeholderImage(text: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
    <rect width="100%" height="100%" fill="${color}"/>
    <text x="50%" y="50%" fill="#fff" font-size="28" font-family="sans-serif"
      text-anchor="middle" dominant-baseline="middle">${text}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// 상세 화면용: 목록의 글 하나에 본문과 이미지를 붙인다.
export function detailOf(post: PostSummary): PostDetail {
  return {
    ...post,
    memberId: post.authorNickname === sampleMember.nickname ? sampleMember.id : 99,
    content:
      '본문 샘플입니다.\n\n실제로는 GET /api/posts/{postId} 응답의 content가 여기에 표시됩니다.\n줄바꿈도 그대로 보여야 합니다.',
    images: post.hasImage
      ? [
          { id: 1, imageUrl: placeholderImage('첨부 이미지 1', '#5b7bd5'), originalName: 'image1.png' },
          { id: 2, imageUrl: placeholderImage('첨부 이미지 2', '#7a8b99'), originalName: 'image2.jpg' },
        ]
      : [],
    updatedAt: post.createdAt,
  }
}

export const sampleComments: Comment[] = [
  {
    id: 1,
    postId: 0,
    parentId: null,
    memberId: 2,
    authorNickname: '코딩하는곰',
    content: '좋은 글 감사합니다',
    deleted: false,
    createdAt: '2026-12-10T15:02:00',
    replies: [
      {
        id: 3,
        postId: 0,
        parentId: 1,
        memberId: 1,
        authorNickname: '테스트유저',
        content: '감사합니다 ㅎㅎ',
        deleted: false,
        createdAt: '2026-12-10T15:10:00',
        replies: [],
      },
    ],
  },
  {
    id: 2,
    postId: 0,
    parentId: null,
    memberId: 5,
    authorNickname: 'ㅇㅇ',
    content: '',
    deleted: true, // 답글이 있어서 내용만 가려진 댓글
    createdAt: '2026-12-10T15:20:00',
    replies: [
      {
        id: 4,
        postId: 0,
        parentId: 2,
        memberId: 3,
        authorNickname: '야구광',
        content: '원댓 뭐라고 했었음?',
        deleted: false,
        createdAt: '2026-12-10T15:25:00',
        replies: [],
      },
    ],
  },
  {
    id: 5,
    postId: 0,
    parentId: null,
    memberId: 1,
    authorNickname: '테스트유저',
    content: '내가 쓴 댓글 (로그인 상태로 보면 삭제 버튼이 보입니다)',
    deleted: false,
    createdAt: '2026-12-10T16:00:00',
    replies: [],
  },
]
