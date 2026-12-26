# 디자인케이코리아

인테리어 전문 회사 디자인케이코리아의 공식 웹사이트입니다.

https://www.designkkorea.com

## 주요 기능

- **갤러리**: 공간 유형별 시공 이미지 조회 및 확대 보기
- **질문 게시판**: 질문 작성, 파일 첨부, 댓글
- **의뢰서 작성**: 연락처와 첨부 파일을 포함한 의뢰 접수

## 기술 스택

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Supabase (Database, Storage)
- Vercel

## 시작하기

Node.js 24와 pnpm이 필요합니다.

```bash
nvm install
pnpm install
pnpm dev
```

실행 전 프로젝트 루트에 `.env.local` 파일을 만들고 아래 값을 입력합니다.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

개발 서버 주소는 http://localhost:3000 입니다.

## 명령어

| 명령어       | 설명           |
| ------------ | -------------- |
| `pnpm dev`   | 개발 서버 실행 |
| `pnpm build` | 프로덕션 빌드  |
| `pnpm start` | 빌드 결과 실행 |
| `pnpm lint`  | ESLint 검사    |

## 폴더 구조

```
src/
├── app/
│   ├── (pages)/      # 회사소개, 갤러리, 질문, 약관 페이지
│   ├── layout.tsx    # 공통 레이아웃, 메타데이터
│   └── page.tsx      # 메인 페이지
├── components/       # 공통 컴포넌트
│   ├── layout/       # Navbar, Footer
│   └── qna/          # 질문 게시판 컴포넌트
└── lib/              # Supabase 클라이언트
```

## Supabase 구성

| 구분    | 이름            | 용도           |
| ------- | --------------- | -------------- |
| Table   | `qna`           | 질문           |
| Table   | `comments`      | 질문 댓글      |
| Table   | `request`       | 의뢰 내역      |
| Storage | `gallery`       | 갤러리 이미지  |
| Storage | `qna-files`     | 질문 첨부 파일 |
| Storage | `request-files` | 의뢰 첨부 파일 |

갤러리 이미지는 `gallery` 버킷의 카테고리 폴더(예: `residence`, `office/image-wall`)에 올리면 해당 페이지에 표시됩니다.

## 배포

`main` 브랜치에 push하면 Vercel에서 자동으로 배포됩니다.
