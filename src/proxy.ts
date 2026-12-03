import type { NextRequest } from 'next/server';
import { updateSession } from '@/utils/supabase/proxy';

/**
 * Обрабатывает входящие запросы и обновляет пользовательскую сессию Supabase.
 *
 * Передаёт текущий запрос в updateSession для синхронизации cookies
 * и поддержания актуального состояния авторизации.
 *
 * @param {NextRequest} request - Входящий запрос.
 * @returns {Promise<NextResponse>} Ответ после обработки сессии.
 */

export const proxy = async (request: NextRequest) => {
	return await updateSession(request);
};

/**
 * Настройки маршрутов, для которых должен выполняться proxy.
 *
 * Исключает статические ресурсы Next.js, favicon и изображения
 * с указанными расширениями из обработки proxy.
 */

export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * Feel free to modify this pattern to include more paths.
		 */
		'/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
	],
};
