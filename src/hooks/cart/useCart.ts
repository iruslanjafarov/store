import { useEffect, useState } from 'react';

import { useCartStore } from '@/store/cart';

import { useAuthStore } from '@/hooks/store/useAuthStore';

import { createClient } from '@/utils/supabase/client';

/**
 * Пользовательский хук для получения корзины пользователя.
 *
 * При изменении пользователя загружает его товары из Supabase
 * и синхронизирует полученные данные с глобальным хранилищем Zustand.
 *
 * Если пользователь не авторизован, очищает корзину.
 *
 * @returns {{ loading: boolean }} Состояние загрузки товара
 */

export const useCart = () => {
	const [loading, setLoading] = useState(false);

	const { user } = useAuthStore((state) => state);

	const setCart = useCartStore((state) => state.setCart);

	useEffect(() => {
		const fetchData = async () => {
			if (!user?.id) {
				setCart([]);

				setLoading(false);

				return;
			}

			try {
				setLoading(true);

				const { data: cart, error } = await createClient()
					.from('cart')
					.select(`*, product:products (*)`)
					.eq('user_id', user?.id);

				if (error) {
					throw new Error(error?.message);
				}

				setCart(cart ?? []);
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, [user?.id, setCart]);

	return { loading };
};
