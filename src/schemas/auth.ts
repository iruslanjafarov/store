import * as z from 'zod';

/**
 * Схема валидации данных для формы авторизации.
 *
 * @constant loginSchema
 * @property {string} email - Адрес электронной почты. Должен соответствовать формату email, не допускающее пустого значения.
 * @property {string} password - Пароль. Обязательное поле, не допускающее пустого значения, и содержать более 6-и символов.
 */

export const loginSchema = z?.object({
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
 * Тип данных формы авторизации, выведенный из схемы loginSchema.
 */

export type LoginSchema = z.infer<typeof loginSchema>;
