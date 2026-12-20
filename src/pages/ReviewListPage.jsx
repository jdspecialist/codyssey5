import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ReviewListPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function fetchReviews() {
      setLoading(true);
      setErrorMsg('');

      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setReviews(data ?? []);
      }
      setLoading(false);
    }

    fetchReviews();
  }, []);

  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>리뷰 목록</h1>
        <Link to="/reviews/new">새 리뷰 작성</Link>
      </div>

      {loading && <p>불러오는 중...</p>}
      {errorMsg && <p style={{ color: 'crimson' }}>오류: {errorMsg}</p>}
      {!loading && !errorMsg && reviews.length === 0 && (
        <p>아직 등록된 리뷰가 없습니다.</p>
      )}

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '16px' }}>
        {reviews.map((item) => (
          <li
            key={item.id}
            style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px' }}
          >
            <Link to={`/reviews/${item.id}`}>
              <strong>{item.title || '(제목 없음)'}</strong> — 평점: {item.rating ?? '-'}
            </Link>
            <p style={{ margin: '6px 0 0' }}>{item.content}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default ReviewListPage;