import { supabase } from './supabase';

/**
 * Авторизует пользователя через Supabase Auth.
 *
 * @param {Object} params - Данные для авторизации.
 * @param {string} params.email - Адрес электронной почты пользователя.
 * @param {string} params.password - Пароль пользователя.
 * @returns {Promise<AuthResponse['data']>} - Данные авторизованного пользователя и его сессии.
 */

export const signIn = async ({
	email,
	password,
}: {
	email: string;
	password: string;
}) => {
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) throw error;

	return data;
};

/**
 * Регистрирует нового пользователя через Supabase Auth.
 *
 * @param {Parameters<typeof supabase.auth.signUp>[0]} params - Данные для регистрации.
 * @returns {Promise<AuthResponse['data']>} Данные зарегистрированного пользователя.
 */

export const signUp = async (
	params: Parameters<typeof supabase.auth.signUp>[0],
) => {
	const { data, error } = await supabase.auth.signUp(params);

	if (error) throw error;

	return data;
};
