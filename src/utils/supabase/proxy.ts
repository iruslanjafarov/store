import { NextRequest, NextResponse } from 'next/server';

import { createServerClient } from '@supabase/ssr';

import { isRoute } from '../routes/isRoute';

import { authRoutes, protectedRoutes } from '@/config/routes';

/**
 * Создаёт ответ с перенаправлением, сохраняя cookies Supabase.
 *
 * @param {string} pathname - Путь перенаправления.
 * @param {NextRequest} request - Входящий запрос.
 * @param {NextResponse} response - Ответ Supabase.
 * @returns {NextResponse} Ответ с перенаправлением.
 */

const createRedirect = (
	pathname: string,
	request: NextRequest,
	response: NextResponse,
): NextResponse => {
	const redirectResponse = NextResponse.redirect(
		new URL(pathname, request.url),
	);

	response.cookies.getAll().forEach((cookie) => {
		redirectResponse.cookies.set(cookie);
	});

	return redirectResponse;
};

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
	const pathname = request?.nextUrl?.pathname;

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

	const claimUser = data?.claims;

	const isProtectedRoute = isRoute(pathname, protectedRoutes);
	const isAuthRoute = isRoute(pathname, authRoutes);

	// Проверяем что пользователь зашел на защищенный маршрут и не является авторизированным.
	if (isProtectedRoute && !claimUser) {
		return createRedirect('/sign-in', request, supabaseResponse);
	}

	// Проверяем что авторизованный пользователь зашел на маршрут с авторизацией.
	if (isAuthRoute && claimUser) {
		return createRedirect('/', request, supabaseResponse);
	}

	return supabaseResponse;
};
