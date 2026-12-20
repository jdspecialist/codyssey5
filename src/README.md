# codyssey5

React, Vite, React Router, Supabase를 기반으로 만든 리뷰 CRUD 웹 애플리케이션(SPA)입니다.

## 주요 기능
- 리뷰 목록 조회 (`/reviews`)
- 리뷰 상세 조회 (`/reviews/:id`)
- 리뷰 작성 (`/reviews/new` — 제목, 카테고리, 평점, 요약, 내용 입력)
- 리뷰 수정 및 삭제

## 기술 스택
- **Frontend:** React, Vite, React Router (`react-router-dom`)
- **Backend / DB:** Supabase (PostgreSQL, Row Level Security)
- **Version Control:** Git, GitHub

## 프로젝트 구조
```text
codyssey5/
├── src/
│   ├── components/
│   ├── hooks/
│   │   ├── useReviews.js
│   │   └── useReviewDetail.js
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── ReviewCreatePage.jsx
│   │   ├── ReviewDetailPage.jsx
│   │   ├── ReviewEditPage.jsx
│   │   └── ReviewListPage.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
└── package.json
