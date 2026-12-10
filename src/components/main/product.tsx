import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

import { useCartStore } from '@/store/cart';

import { useAuthStore } from '@/hooks/store/useAuthStore';

import { addProductInCart } from '@/api/cart/addProductInCart';

import { IProduct } from '@/types/product';

import { Notification } from '@/components/notification';
import { Button } from '@/components/button';
import { removeProductInCart } from '@/api/cart/removeProductInCart';

/**
 * Карточка товара с изображением, названием, ценой и кнопками покупки.
 *
 * @param {IProduct} props - Данные товара
 * @returns {JSX.Element} Компонент карточки товара
 */

export const Product = ({ id, name, price, thumbnail }: IProduct) => {
	const [loadingAddingCart, setLoadingAddingCart] = useState(false);
	const [loadingRemoveCart, setLoadingRemoveCart] = useState(false);

	const user = useAuthStore((state) => state.user);

	const addCart = useCartStore((state) => state.addCart);
	const removeCart = useCartStore((state) => state.removeCart);

	const isInCart = useCartStore((state) =>
		state.cart.some((product) => product.product_id === id),
	);

	const handleAddProductInCart = async () => {
		if (!user) {
			Notification({
				type: 'error',
				message: 'Для добавления товаров в корзину необходимо авторизоваться!',
			});

			return;
		}

		try {
			setLoadingAddingCart(true);

			const { cartProduct } = await addProductInCart(user.id, id);

			addCart(cartProduct);

			Notification({
				type: 'success',
				message: 'Товар успешно добавлен в корзину!',
			});
		} catch (error) {
			console.error(error);

			Notification({
				type: 'error',
				message:
					'Произошла ошибка при добавлении товара в корзину! Обратитесь в поддержку.',
			});
		} finally {
			setLoadingAddingCart(false);
		}
	};

	const handleRemoveProductInCart = async () => {
		if (!user) {
			Notification({
				type: 'error',
				message: 'Для удаления товаров из корзины необходимо авторизоваться!',
			});

			return;
		}

		try {
			setLoadingRemoveCart(true);

			const { removingCartProduct } = await removeProductInCart(user?.id, id);

      removeCart(removingCartProduct);

			Notification({
				type: 'success',
				message: 'Товар успешно удален из корзины!',
			});
		} catch (error) {
			console.error(error);

			Notification({
				type: 'error',
				message:
					'Произошла ошибка при удалении товара из корзины! Обратитесь в поддержку.',
			});
		} finally {
			setLoadingRemoveCart(false);
		}
	};

	return (
		<div className='relative flex w-60 shrink-0 flex-col gap-2'>
			<Link href={`/detail/${id}`} className='absolute inset-0 z-0' />
			<div className='relative z-10 flex size-60 shrink-0 flex-col gap-2 pointer-events-none'>
				<Image
					src={thumbnail}
					alt={name}
					width={300}
					height={300}
					className='size-full object-contain'
					loading='eager'
				/>
			</div>
			<h3 className='pointer-events-none relative z-10 text-gray-600'>
				{name}
			</h3>
			<data className='pointer-events-none relative z-10' value={price}>
				{price} ₽
			</data>

			<div className='relative z-10 flex w-full flex-1 gap-2'>
				{isInCart ? (
					<Button
						onClick={handleRemoveProductInCart}
						disabled={loadingRemoveCart}
						className='bg-red-600'
					>
						{!loadingRemoveCart ? 'Удалить из корзины' : 'Удаление'}
					</Button>
				) : (
					<Button onClick={handleAddProductInCart} disabled={loadingAddingCart}>
						{!loadingAddingCart ? 'В корзину' : 'Загрузка'}
					</Button>
				)}
			</div>
		</div>
	);
};
