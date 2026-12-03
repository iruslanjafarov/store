import type { User } from '@supabase/supabase-js';

/**
 * Состояние и методы управления авторизацией пользователя.
 *
 * @property {User | null} user - Данные текущего авторизованного пользователя.
 * @property {(user: User | null) => void} setUser - Обновляет данные текущего пользователя.
 */

export interface IAuth {
	user: User | null;
	setUser: (user: User | null) => void;
}
