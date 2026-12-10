import { createClient } from '@/utils/supabase/client';

/**
 * Добавляет товар в корзину пользователя.
 *
 * @param {number} userId - Идентификатор пользователя.
 * @param {string} productId - Идентификатор добавляемого товара.
 * @returns {Promise<void>} Promise, который завершается после добавления товара.
 * @throws {Error} Ошибка при добавлении товара в базу данных.
 */

export const addProductInCart = async (userId: number, productId: string) => {
	const { error } = await createClient()
		.from('cart')
		.insert({ user_id: userId, product_id: productId });

	if (error) throw error;
};
