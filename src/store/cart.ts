import { ICart } from '@/types/cart';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

/**
 * Интерфейс глобального хранилища корзины.
 *
 * @property {ICart[]} cart - Массив товаров, добавленных в корзину.
 * @property {(cart: ICart[]) => void} setCart - Полностью заменяет содержимое корзины.
 * @property {(product: ICart) => void} addCart - Добавляет новую запись товара в корзину.
 * @property {(deletingProduct: ICart) => void} removeCart - Удаляет товар из корзины по его идентификатору.
 */

interface IUseCartStore {
	cart: ICart[];

	setCart: (cart: ICart[]) => void;
	addCart: (product: ICart) => void;
	removeCart: (productId: ICart) => void;
}

/**
 * Глобальное хранилище корзины на базе Zustand.
 *
 * Предоставляет методы для получения и изменения содержимого корзины.
 */

export const useCartStore = create<IUseCartStore>()(
	devtools((set) => ({
		cart: [],

		setCart: (cart) => set({ cart }),
		addCart: (product) => set((state) => ({ cart: [...state.cart, product] })),
		removeCart: (deletingProduct) =>
			set((state) => ({
				cart: state.cart.filter(
					(product) => product.product_id !== deletingProduct.product_id,
				),
			})),
	})),
);
