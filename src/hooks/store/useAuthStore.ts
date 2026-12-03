import { useContext } from 'react';

import { AuthContext } from '@/providers/authProvider';
import { useStore } from 'zustand';

import type { IAuth } from '@/types/auth/auth';

/**
 * Возвращает выбранные данные из хранилища авторизации.
 *
 * Использует селектор для получения необходимой части состояния Zustand,
 * подписывая компонент только на изменения выбранных данных.
 *
 * Выбрасывает ошибку, если хук используется вне AuthProvider.
 *
 * @template T - Тип возвращаемого значения селектора.
 * @param {(state: IAuth) => T} selector - Функция выбора данных из состояния авторизации.
 * @returns {T} Выбранные данные из хранилища авторизации.
 */

export const useAuthStore = <T>(selector: (state: IAuth) => T): T => {
	const store = useContext(AuthContext);

	if (!store) {
		throw new Error('Error with get store!');
	}

	return useStore(store, selector);
};
