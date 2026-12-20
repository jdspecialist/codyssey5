import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <h1>추천 &amp; 리뷰 홈</h1>
      <p>리뷰 목록을 보거나 새 리뷰를 작성해 보세요.</p>

      <nav style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <Link to="/reviews">리뷰 목록 보기</Link>
        <Link to="/reviews/new">새 리뷰 작성</Link>
      </nav>
    </main>
  );
}

export default HomePage;