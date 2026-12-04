import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { axiosClient } from '../api/axiosClient';
import type { AsyncState, TokenResponse } from '../types';

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginState, setLoginState] = useState<AsyncState<null>>({ status: 'idle' });
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (username.length < 3 || password.length < 4) {
      setLoginState({ status: 'error', error: 'Логин от 3 символов, пароль от 4 символов' });
      return;
    }

    setLoginState({ status: 'loading' });
    try {
      const res = await axiosClient.post<TokenResponse>('/login', { username, password });
      localStorage.setItem('token', res.data.access_token);
      setLoginState({ status: 'success', data: null });
      navigate('/profile');
    } catch (err) {
      const msg = axios.isAxiosError(err) && err.response?.data?.detail
        ? err.response.data.detail
        : 'Ошибка авторизации';
      setLoginState({ status: 'error', error: msg });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 border rounded-lg shadow bg-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Вход в систему</h2>
      <p className="text-xs text-slate-500 mb-4 text-center">Тестовые данные: admin / 1234</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Логин"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
        />

        {loginState.status === 'error' && (
          <p className="text-red-600 text-sm">{loginState.error}</p>
        )}

        <button
          type="submit"
          disabled={loginState.status === 'loading'}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-300"
        >
          {loginState.status === 'loading' ? 'Вход...' : 'Войти'}
        </button>
      </form>
    </div>
  );
};