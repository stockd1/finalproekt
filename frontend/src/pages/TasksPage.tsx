import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';

export const TasksPage = () => {
  const { tasksState, filter, setFilter, fetchTasks, addTask } = useTaskStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Список задач</h2>

      {/* Фильтры через Zustand */}
      <div className="flex gap-2 mb-6">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded border ${
              filter === f ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'
            }`}
          >
            {f === 'all' ? 'Все' : f === 'active' ? 'В работе' : 'Выполненные'}
          </button>
        ))}
      </div>

      {/* Форма добавления (доступна авторизованным) */}
      {token && (
        <form onSubmit={handleCreate} className="bg-slate-100 p-4 rounded-lg mb-6 flex flex-col gap-3">
          <h3 className="font-semibold">Новая задача</h3>
          <input
            type="text"
            placeholder="Название задачи"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          />
          <input
            type="text"
            placeholder="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded bg-white"
          />
          <button type="submit" className="bg-green-600 text-white py-2 rounded hover:bg-green-700 w-40">
            Добавить
          </button>
        </form>
      )}

      {/* Отображение состояний loading / error / data */}
      {tasksState.status === 'loading' && <p className="text-blue-600">Загрузка задач...</p>}
      {tasksState.status === 'error' && <p className="text-red-600">Ошибка: {tasksState.error}</p>}
      {tasksState.status === 'success' && (
        <div className="grid gap-4">
          {tasksState.data
            .filter((t) => {
              if (filter === 'completed') return t.completed;
              if (filter === 'active') return !t.completed;
              return true;
            })
            .map((task) => (
              <div key={task.id} className="border p-4 rounded-lg shadow-sm flex justify-between items-center bg-white">
                <div>
                  <h3 className="font-bold text-lg">{task.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded ${task.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {task.completed ? 'Выполнено' : 'В процессе'}
                  </span>
                </div>
                <Link to={`/tasks/${task.id}`} className="text-blue-600 hover:underline">
                  Подробнее →
                </Link>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};