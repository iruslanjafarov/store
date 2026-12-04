import * as z from 'zod';

/**
 * Схема валидации данных для авторизации пользователя.
 *
 * @property {string} email - Адрес электронной почты пользователя.
 * @property {string} password - Пароль пользователя.
 */

export const signInSchema = z?.object({
	email: z
		?.string()
		?.trim()
		?.min(1, { error: "Поле 'Почта' является обязательным для заполнения!" })
		?.email({ error: 'Данная запись не является почтовым адресом!' }),
	password: z
		?.string()
		?.nonempty({
			error: "Поле 'Пароль' является обязательным для заполнения!",
		})
		?.min(6, { error: 'Пароль должен содержать минимум 6 символов!' }),
});

/**
 * Схема валидации данных для регистрации пользователя.
 *
 * Расширяет signInSchema дополнительным полем имени.
 *
 * @property {string} first_name - Имя пользователя.
 */

export const signUpSchema = signInSchema?.extend({
	first_name: z
		?.string()
		?.min(2, { error: 'Имя должно содержать минимум 2 символа!' }),
});

export type SignInSchema = z.infer<typeof signInSchema>;
export type SignUpSchema = z.infer<typeof signUpSchema>;
