import { Link, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 text-white p-4 shadow-md">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-blue-400">Главная</Link>
          <Link to="/tasks" className="hover:text-blue-400">Задачи</Link>
          <Link to="/profile" className="hover:text-blue-400">Профиль (Приватный)</Link>
        </div>
        <div>
          {token ? (
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
            >
              Выйти
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm"
            >
              Войти
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};