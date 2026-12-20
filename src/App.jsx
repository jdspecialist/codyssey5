import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ReviewListPage from './pages/ReviewListPage';
import ReviewCreatePage from './pages/ReviewCreatePage';
import ReviewDetailPage from './pages/ReviewDetailPage';
import ReviewEditPage from './pages/ReviewEditPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reviews" element={<ReviewListPage />} />
        <Route path="/reviews/new" element={<ReviewCreatePage />} />
        <Route path="/reviews/:id" element={<ReviewDetailPage />} />
        <Route path="/reviews/:id/edit" element={<ReviewEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;