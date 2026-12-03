import { connection } from 'next/server';
import type { ReactNode } from 'react';

import { createServer } from '@/utils/supabase/server';
import AuthProvider from '@/providers/authProvider';

/**
 * Серверная обёртка провайдера состояния авторизации.
 *
 * Переводит выполнение в request-time rendering, создаёт Supabase-клиент
 * и получает текущего авторизованного пользователя.
 *
 * Передаёт первоначальные данные пользователя в AuthProvider
 * для инициализации клиентского Zustand Store.
 *
 * @param {Object} props - Свойства компонента.
 * @param {ReactNode} props.children - Дочерние компоненты обёртки.
 * @returns {Promise<JSX.Element>} Провайдер авторизации с дочерними компонентами.
 */

const AuthProviderWrapper = async ({ children }: { children: ReactNode }) => {
	await connection();

	const supabase = await createServer();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	return <AuthProvider initialUser={user}>{children}</AuthProvider>;
};

export default AuthProviderWrapper;
