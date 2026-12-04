import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold text-slate-800 mb-4">404</h1>
      <p className="text-slate-600 mb-6">Страница не найдена</p>
      <Link to="/" className="text-blue-600 hover:underline">
        Вернуться на главную
      </Link>
    </div>
  );
};