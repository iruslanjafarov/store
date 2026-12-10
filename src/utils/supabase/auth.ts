import type { SignUpWithPasswordCredentials } from '@supabase/supabase-js';

import { createClient } from './client';

import { Notification } from '@/components/notification';
import { isRoute } from '../routes/isRoute';
import { protectedRoutes } from '@/config/routes';

/**
 * Авторизует пользователя через Supabase Auth.
 *
 * Выполняет вход с использованием электронной почты и пароля.
 * При неверных учётных данных отображает уведомление об ошибке.
 *
 * @param {Object} params - Данные для авторизации.
 * @param {string} params.email - Электронная почта пользователя.
 * @param {string} params.password - Пароль пользователя.
 * @returns {Promise<AuthResponse>} Данные авторизации.
 */

export const signIn = async ({
	email,
	password,
}: {
	email: string;
	password: string;
}) => {
	const { data, error } = await createClient().auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		if (error.code === 'invalid_credentials') {
			Notification({
				type: 'error',
				message:
					'Неверная почта или пароль! Проверьте правильность введённых данных!',
			});
		}

		throw error;
	}

	return data;
};

/**
 * Регистрирует нового пользователя через Supabase Auth.
 *
 * Принимает параметры регистрации, соответствующие методу signUp
 * Supabase Auth.
 *
 * @param {Parameters<typeof supabase.auth.signUp>[0]} params - Параметры регистрации.
 * @returns {Promise<SignUpResponse>} Данные зарегистрированного пользователя.
 */

export const signUp = async (params: SignUpWithPasswordCredentials) => {
	const { data, error } = await createClient().auth.signUp(params);

	if (error) throw error;

	return data;
};

/**
 * Выполняет выход пользователя из аккаунта через Supabase Auth.
 *
 * При успешном выходе отображает уведомление об успешной деавторизации.
 * При возникновении ошибки выводит её в консоль.
 *
 * @returns {Promise<void>} Promise, завершающийся после выхода из аккаунта.
 */

export const signOut = async ({
	pathname,
	router,
}: {
	pathname: string;
	router: { replace: (href: string) => void };
}) => {
	const { error } = await createClient().auth.signOut();

	if (error) {
		console.error(error);
	}

	if (isRoute(pathname, protectedRoutes)) {
		router?.replace('/sign-in');
	}

	Notification({
		type: 'success',
		message: 'Успешный выход с аккаунта!',
	});
};
