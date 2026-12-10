import { createClient } from '@/utils/supabase/client';

/**
 * Добавляет товар в корзину пользователя.
 *
 * @param {string} userId - Идентификатор пользователя.
 * @param {number} productId - Идентификатор добавляемого товара.
 * @returns {Promise<{ cartProduct: ICart }>} Объект с созданной записью корзины.
 * @throws {Error} Ошибка при добавлении товара в базу данных.
 */

export const addProductInCart = async (userId: string, productId: number) => {
	const { data: cartProduct, error } = await createClient()
		.from('cart')
		.insert({ user_id: userId, product_id: productId })
		.select()
		.single();

	if (error) throw error;

	return { cartProduct };
};
