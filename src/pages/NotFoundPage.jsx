import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 올바른지 확인해 주세요.</p>
      <Link to="/">홈으로 돌아가기</Link>
    </main>
  );
}

export default NotFoundPage;