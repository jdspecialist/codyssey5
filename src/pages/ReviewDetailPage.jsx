import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ReviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      setErrorMsg('');

      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        setErrorMsg(error.message);
      } else {
        setReview(data);
      }
      setLoading(false);
    }

    fetchDetail();
  }, [id]);

  async function handleDelete() {
    const { error } = await supabase.from('reviews').delete().eq('id', id);
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    navigate('/reviews');
  }

  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <Link to="/reviews">← 목록으로</Link>

      {loading && <p>불러오는 중...</p>}
      {errorMsg && <p style={{ color: 'crimson' }}>오류: {errorMsg}</p>}

      {!loading && review && (
        <article style={{ marginTop: '16px' }}>
          <h1>{review.title}</h1>
          <p>평점: {review.rating}</p>
          <p style={{ whiteSpace: 'pre-line' }}>{review.content}</p>

          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <Link to={`/reviews/${review.id}/edit`}>수정하기</Link>
            <button type="button" onClick={handleDelete}>
              삭제하기
            </button>
          </div>
        </article>
      )}
    </main>
  );
}

export default ReviewDetailPage;