import * as z from 'zod';

/**
 * Схема валидации данных профиля пользователя.
 *
 * @property {string} email - Адрес электронной почты пользователя.
 * @property {string} first_name - Имя пользователя.
 */

export const profileSchema = z?.object({
	email: z
		?.string()
		?.trim()
		?.min(1, { error: "Поле 'Почта' является обязательным для заполнения!" })
		?.email({ error: 'Данная запись не является почтовым адресом!' }),
	first_name: z?.string(),
});

export type ProfileSchema = z.infer<typeof profileSchema>;
