import { IProduct } from './product';

/**
 * Интерфейс записи товара в корзине пользователя.
 *
 * @property {number} id - Уникальный идентификатор записи корзины.
 * @property {number} user_id - Идентификатор пользователя.
 * @property {number} product_id - Идентификатор товара.
 * @property {number} quantity - Количество единиц товара в корзине.
 */

export interface ICart {
	id: number;
	user_id: number;
	product_id: number;
	quantity: number;
	product: IProduct;
}
