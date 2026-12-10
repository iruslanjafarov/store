import { createClient } from '@/utils/supabase/client';

/**
 * Удаляет товар из корзины пользователя.
 *
 * @param {string} userId - Идентификатор пользователя.
 * @param {number} productId - Идентификатор удаляемого товара.
 * @returns {Promise<{ removingCartProduct: ICart }>} Объект с удаленной записью корзины.
 * @throws {Error} Ошибка при удалении товара из базу данных.
 */

export const removeProductInCart = async (
	userId: string,
	productId: number,
) => {
	const { data: removingCartProduct, error } = await createClient()
		.from('cart')
		.delete()
		.eq('user_id', userId)
		.eq('product_id', productId)
		.select()
		.single();

	if (error) throw error;

	return { removingCartProduct };
};
