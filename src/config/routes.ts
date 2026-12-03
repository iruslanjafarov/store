export const protectedRoutes = ['/profile'];

export const authRoutes = ['/sign-in', '/sign-up'];

/**
 * Проверяет, соответствует ли путь одному из указанных маршрутов.
 *
 * @param {string} pathname - Текущий путь.
 * @param {string[]} routes - Список маршрутов.
 * @returns {boolean} Результат проверки.
 */

export const isRoute = (pathname: string, routes: string[]) => {
	return routes.some(
		(route) => pathname === route || pathname.startsWith(`${route}/`),
	);
};
