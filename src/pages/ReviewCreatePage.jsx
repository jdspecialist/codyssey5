import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ReviewCreatePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [rating, setRating] = useState(5);
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !category.trim() || !summary.trim() || !content.trim()) {
      setErrorMsg('제목, 카테고리, 요약, 내용을 모두 입력해 주세요.');
      return;
    }

    setSaving(true);
    setErrorMsg('');

    const { error } = await supabase.from('reviews').insert([
      {
        title: title.trim(),
        category: category.trim(),
        rating: Number(rating),
        summary: summary.trim(),
        content: content.trim(),
      },
    ]);

    setSaving(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    navigate('/reviews');
  }

  return (
    <main style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <h1>새 리뷰 작성</h1>
      <Link to="/reviews">목록으로 돌아가기</Link>

      <form
        onSubmit={handleSubmit}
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
          카테고리
          <input
            type="text"
            placeholder="예: 동료 추천, 강의, 도구"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
          한 줄 요약
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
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

        {errorMsg && <p style={{ color: 'crimson' }}>오류: {errorMsg}</p>}

        <button type="submit" disabled={saving} style={{ padding: '10px' }}>
          {saving ? '저장 중...' : '저장하기'}
        </button>
      </form>
    </main>
  );
}

export default ReviewCreatePage;