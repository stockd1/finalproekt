import { create } from 'zustand';
import { axiosClient } from '../api/axiosClient';
import type { AsyncState, Task, TaskCreatePayload } from '../types';

interface TaskStore {
  tasksState: AsyncState<Task[]>;
  filter: 'all' | 'completed' | 'active';
  setFilter: (filter: 'all' | 'completed' | 'active') => void;
  fetchTasks: () => Promise<void>;
  addTask: (payload: TaskCreatePayload) => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasksState: { status: 'idle' },
  filter: 'all',

  setFilter: (filter) => set({ filter }),

  fetchTasks: async () => {
    set({ tasksState: { status: 'loading' } });
    try {
      const response = await axiosClient.get<Task[]>('/tasks');
      set({ tasksState: { status: 'success', data: response.data } });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка загрузки задач';
      set({ tasksState: { status: 'error', error: message } });
    }
  },

  addTask: async (payload) => {
    const response = await axiosClient.post<Task>('/tasks', payload);
    const currentState = get().tasksState;
    if (currentState.status === 'success') {
      set({
        tasksState: {
          status: 'success',
          data: [...currentState.data, response.data],
        },
      });
    }
  },
}));