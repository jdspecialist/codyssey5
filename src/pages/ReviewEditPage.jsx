import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ReviewEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function loadReview() {
      setLoading(true);
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        setErrorMsg(error.message);
      } else if (data) {
        setTitle(data.title ?? '');
        setRating(data.rating ?? 5);
        setContent(data.content ?? '');
      }
      setLoading(false);
    }

    loadReview();
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    const { error } = await supabase
      .from('reviews')
      .update({
        title: title.trim(),
        rating: Number(rating),
        content: content.trim(),
      })
      .eq('id', id);

    setSaving(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    navigate(`/reviews/${id}`);
  }

  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <h1>리뷰 수정</h1>
      <Link to={`/reviews/${id}`}>상세 페이지로</Link>

      {loading && <p>불러오는 중...</p>}
      {errorMsg && <p style={{ color: 'crimson' }}>오류: {errorMsg}</p>}

      {!loading && (
        <form
          onSubmit={handleUpdate}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}
        >
          <label>
            제목
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            />
          </label>

          <label>
            평점 (1~5)
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            />
          </label>

          <label>
            내용
            <textarea
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            />
          </label>

          <button type="submit" disabled={saving} style={{ padding: '10px' }}>
            {saving ? '수정 중...' : '수정 완료'}
          </button>
        </form>
      )}
    </main>
  );
}

export default ReviewEditPage;