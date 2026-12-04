export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface TaskCreatePayload {
  title: string;
  description: string;
}

export interface User {
  id: number;
  username: string;
  role: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

// Дискриминированный union для асинхронных состояний
export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: T };