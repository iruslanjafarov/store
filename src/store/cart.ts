import { ICart } from '@/types/cart';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

/**
 * Интерфейс глобального хранилища корзины.
 *
 * @property {ICart[]} cart - Массив товаров в корзине.
 * @property {(cart: ICart[]) => void} setCart - Обновляет содержимое корзины.
 * @property {(product: ICart) => void} addCart - Добавляет новую запись в корзину.
 */

interface IUseCartStore {
	cart: ICart[];

	setCart: (cart: ICart[]) => void;
	addCart: (product: ICart) => void;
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
	})),
);
