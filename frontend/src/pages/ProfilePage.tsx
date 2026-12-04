import { useEffect, useState } from 'react';
import { axiosClient } from '../api/axiosClient';
import type { AsyncState, User } from '../types';

export const ProfilePage = () => {
  const [profileState, setProfileState] = useState<AsyncState<User>>({ status: 'idle' });

  useEffect(() => {
    const fetchProfile = async () => {
      setProfileState({ status: 'loading' });
      try {
        const res = await axiosClient.get<User>('/profile');
        setProfileState({ status: 'success', data: res.data });
      } catch {
        setProfileState({ status: 'error', error: 'Ошибка загрузки профиля' });
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 mt-6 border rounded-lg bg-white shadow">
      <h2 className="text-2xl font-bold mb-4">Личный кабинет (Защищено)</h2>
      {profileState.status === 'loading' && <p className="text-blue-600">Загрузка данных профиля...</p>}
      {profileState.status === 'error' && <p className="text-red-600">{profileState.error}</p>}
      {profileState.status === 'success' && (
        <div className="space-y-2">
          <p><strong>ID:</strong> {profileState.data.id}</p>
          <p><strong>Пользователь:</strong> {profileState.data.username}</p>
          <p><strong>Роль:</strong> {profileState.data.role}</p>
        </div>
      )}
    </div>
  );
};