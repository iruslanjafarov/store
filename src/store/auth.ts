import { createStore } from 'zustand/vanilla';
import { devtools } from 'zustand/middleware';

import type { User } from '@supabase/supabase-js';
import type { IAuth } from '@/types/auth/auth';

/**
 * Создаёт Zustand Store для управления состоянием авторизации.
 *
 * Инициализирует хранилище первоначальными данными пользователя
 * и предоставляет метод для обновления текущего пользователя.
 *
 * @param {User | null} initialUser - Первоначальные данные пользователя.
 * @returns {StoreApi<IAuth>} Экземпляр Zustand Store авторизации.
 */

const createAuthStore = (initialUser: User | null) =>
	createStore<IAuth>()(
		devtools((set) => ({
			user: initialUser,

			setUser: (user: User | null) => set({ user }),
		})),
	);

export default createAuthStore;
