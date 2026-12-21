# codyssey5

React, Vite, React Router, Supabase를 기반으로 구축한 리뷰 CRUD 웹 애플리케이션(SPA)입니다.

- **배포 URL:** `http://localhost:5173/` (Vercel / Netlify 배포 후 갱신)
- **동작 증빙:** 홈·목록·상세·작성·수정·삭제 화면 및 Supabase Table Editor 반영 스크린샷 첨부 예정

## 주요 기능 및 CRUD 갱신 흐름
- **목록 조회 (`/reviews`):** 전체 리뷰를 조회하고 로딩·에러·빈·성공 상태를 분기 렌더링합니다.
- **상세 조회 (`/reviews/:id`):** 선택한 리뷰의 상세 내용을 조회합니다.
- **작성 (`/reviews/new`):** 제목, 카테고리, 평점(1~5), 요약, 내용을 입력하고 필수값 및 평점 범위 검증 후 저장합니다.
- **수정 (`/reviews/:id/edit`):** 기존 리뷰를 수정하고 상세/목록 화면에 반영합니다.
- **삭제 및 갱신:** 상세 화면에서 삭제 요청 후 DB 반영이 완료되면 목록 상태/쿼리를 재조회하거나 대상 항목을 제거해 `/reviews`로 이동합니다.

## 기술 스택
- **Frontend:** React, Vite, React Router (`react-router-dom`)
- **Backend / DB:** Supabase (PostgreSQL, Row Level Security)
- **Version Control:** Git, GitHub

## 프로젝트 구조 및 폴더별 책임
```text
codyssey5/
├── src/
│   ├── components/   # 공통 UI 및 리뷰 도메인 재사용 컴포넌트 (8개 구성 기준)
│   ├── hooks/
│   │   ├── useReviews.js       # 목록 조회 및 상태 관리 커스텀 훅
│   │   └── useReviewDetail.js  # 단건 상세 조회 및 상태 관리 커스텀 훅
│   ├── lib/
│   │   └── supabase.js         # 환경변수 기반 Supabase 클라이언트 초기화
│   ├── pages/
│   │   ├── HomePage.jsx          # 랜딩/진입 화면
│   │   ├── NotFoundPage.jsx      # 404 폴백 화면
│   │   ├── ReviewCreatePage.jsx  # 리뷰 작성 폼 및 검증
│   │   ├── ReviewDetailPage.jsx  # 리뷰 상세 및 삭제 액션
│   │   ├── ReviewEditPage.jsx    # 리뷰 수정 폼
│   │   └── ReviewListPage.jsx    # 리뷰 목록 및 상태 분기
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
└── package.json