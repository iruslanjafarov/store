import { createBrowserClient } from '@supabase/ssr';

/**
 * Создаёт и возвращает клиент Supabase для браузерной среды.
 *
 * Использует публичные переменные окружения для подключения
 * к проекту Supabase и поддерживает работу с авторизационными cookies.
 *
 * @returns {SupabaseClient} Экземпляр Supabase-клиента.
 */

export const createClient = () => {
	return createBrowserClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
	);
};
