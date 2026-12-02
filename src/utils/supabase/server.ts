import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

/**
 * Создаёт и возвращает Supabase-клиент для серверной среды.
 *
 * Получает cookies текущего HTTP-запроса и передаёт их
 * Supabase-клиенту для чтения и обновления пользовательской сессии.
 *
 * При невозможности записи cookies перехватывает ошибку,
 * поскольку изменение cookies недоступно в некоторых серверных контекстах.
 *
 * @returns {Promise<SupabaseClient>} Экземпляр Supabase-клиента.
 */

export const createServer = async () => {
	const cookie = await cookies();

	return createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
		{
			cookies: {
				getAll() {
					return cookie.getAll();
				},
				setAll(cookiesToSet) {
					try {
						cookiesToSet.forEach(({ name, value, options }) =>
							cookie.set(name, value, options),
						);
					} catch {}
				},
			},
		},
	);
};
