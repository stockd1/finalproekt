import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 text-center mt-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-4">
        Система управления задачами
      </h1>
      <p className="text-slate-600 mb-6">
        Финальный проект: React + TypeScript + Zustand + FastAPI JWT.
      </p>
      <Link
        to="/tasks"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Перейти к списку задач
      </Link>
    </div>
  );
};