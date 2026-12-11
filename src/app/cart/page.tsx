'use client';

// Тестовый компонент: JSDoc, Sort Imports!

import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { Icon } from '@/components/icon';
import { Input } from '@/components/input';
import { Spinner } from '@/components/spinner';
import { TransitionView } from '@/components/transitionView';
import { useCart } from '@/hooks/cart/useCart';
import { useCartStore } from '@/store/cart';
import { transformImageLink } from '@/utils/supabase/transform/transformImageLink';
import Image from 'next/image';

const Cart = () => {
	const cart = useCartStore((state) => state.cart);
	const { loading: loadingCart } = useCart();

	return (
		<Container className='max-w-250! my-12'>
			<h1 className='text-2xl underline'>Корзина</h1>
			{loadingCart ? (
				<div className='w-full h-full flex justify-center items-center'>
					<Spinner />
				</div>
			) : (
				<div className='flex flex-col items-center gap-3 mt-5'>
					{cart.map((product, index) => (
						<TransitionView
							key={product.product.id}
							index={index}
							className='w-full'
							animate
						>
							<div className='w-full px-1 py-3 border border-gray-300 rounded-xl'>
								<div className='flex justify-between items-center'>
									<div className='flex items-center'>
										<div className='size-20'>
											<Image
												src={transformImageLink(product.product.thumbnail)}
												width={50}
												height={50}
												alt={product.product.name}
												className='object-cover mx-auto'
											/>
										</div>
										<hr className='h-5 mx-2 border-r border-gray-300' />
										<div className=''>{product.product.name}</div>
									</div>
									<div className='mr-5 flex items-center gap-10'>
										<div className='flex items-center gap-2 h-20'>
											{/* <Icon name='minus' className='text-black size-5 shrink-0' /> */}
											<Input
												name='test'
												type='text'
												register={() => {}} // Довести до ума
												disabled
												value={product?.quantity}
												className='w-10! h-8! p-0! text-center'
											/>
											{/* <Icon name='plus' className='text-black size-5 shrink-0' /> */}
										</div>
										<hr className='h-5 mx-2 border-r border-gray-300' />
										<data className='pointer-events-none relative z-10'>
											{product.product.price}₽
										</data>
									</div>
								</div>
							</div>
						</TransitionView>
					))}
				</div>
			)}
			<div className='w-full flex flex-col'>
				<div className='flex justify-between items-center py-4'>
					<div className=''>Итого</div>
					<data className='pointer-events-none relative z-10'>
						{cart?.reduce(
							(acc, item) => acc + item?.product?.price * item.quantity,
							0,
						)}
						₽
					</data>
				</div>
				<Button>Перейти к оформлению</Button>
				<p className='mt-3 text-center text-zinc-500'>
					Доступные способы и время доставки можно выбрать при оформлении
					заказа.
				</p>
			</div>
		</Container>
	);
};

export default Cart;
