import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { axiosClient } from '../api/axiosClient';
import type { AsyncState, Task } from '../types';

export const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [state, setState] = useState<AsyncState<Task>>({ status: 'idle' });

  useEffect(() => {
    const loadTask = async () => {
      setState({ status: 'loading' });
      try {
        const res = await axiosClient.get<Task>(`/tasks/${id}`);
        setState({ status: 'success', data: res.data });
      } catch {
        setState({ status: 'error', error: 'Не удалось загрузить задачу или она не существует' });
      }
    };
    if (id) loadTask();
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link to="/tasks" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Назад к списку
      </Link>

      {state.status === 'loading' && <p className="text-blue-600">Загрузка деталей...</p>}
      {state.status === 'error' && <p className="text-red-600">{state.error}</p>}
      {state.status === 'success' && (
        <div className="border p-6 rounded-lg shadow bg-white">
          <h1 className="text-2xl font-bold mb-2">{state.data.title}</h1>
          <p className="text-slate-700 mb-4">{state.data.description}</p>
          <p className="text-sm text-slate-500">
            Статус: {state.data.completed ? 'Завершена' : 'Активна'}
          </p>
        </div>
      )}
    </div>
  );
};