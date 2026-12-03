import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Обновляет пользовательскую сессию Supabase и синхронизирует cookies
 * между входящим запросом и исходящим ответом Next.js.
 *
 * Создаёт серверный Supabase-клиент, предоставляет ему доступ
 * к cookies запроса и обрабатывает их обновление.
 * Проверяет JWT через getClaims() для поддержания актуальной сессии.
 *
 * @param {NextRequest} request - Входящий запрос Next.js.
 * @returns {Promise<NextResponse>} Ответ Next.js с актуальными cookies.
 */

export const updateSession = async (request: NextRequest) => {
	let supabaseResponse = NextResponse?.next({ request });

	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
		{
			cookies: {
				getAll() {
					return request?.cookies?.getAll();
				},
				setAll(cookiesToSet, headers) {
					cookiesToSet?.forEach(({ name, value }) =>
						request?.cookies?.set(name, value),
					);

					supabaseResponse = NextResponse?.next({ request });

					cookiesToSet?.forEach(({ name, value, options }) =>
						supabaseResponse?.cookies?.set(name, value, options),
					);

					Object.entries(headers)?.forEach(([key, value]) =>
						supabaseResponse?.headers?.set(key, value),
					);
				},
			},
		},
	);

	const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

	return supabaseResponse;
};
