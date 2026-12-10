'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';

import useStore from '@/store/store';

import { useProducts } from '@/hooks/products/useProducts';

import { Container } from '@/components/container';
import { TransitionView } from '@/components/transitionView';
import { Icon } from '@/components/icon';

/**
 * Список логотипов поддерживаемых платёжных систем.
 *
 * @property {'apple' | 'google' | 'mir' | 'visa' | 'mastercard'} name - Название платёжной системы
 */

interface ILogos {
	name: 'apple' | 'google' | 'mir' | 'visa' | 'mastercard';
}

/**
 * Компонент футера приложения с информацией о способах оплаты и авторских правах.
 * Отображается после загрузки товаров и исключается на указанных маршрутах.
 * Первоначальное появление сопровождается анимацией.
 *
 * @returns {JSX.Element | null} Компонент футера или null, если отображение не требуется
 */

const Footer = () => {
	const [isFirstView, setIsFirstView] = useState(true);

	const pathname = usePathname();

	const products = useStore(state => state.products);
	const { loading } = useProducts();

	const lastProductIndex = products?.length;

	const hideFooterRoute = ['/sign-in', '/sign-up', '/detail', '/profile', '/cart'];

	const shouldHideFooter = hideFooterRoute.some(
		(route) => pathname === route || pathname.startsWith(`${route}/`),
	);

	if (shouldHideFooter) {
		return null;
	}

	if (loading || !products?.length) {
		return null;
	}

	const Logos: ILogos[] = [
		{ name: 'apple' },
		{ name: 'google' },
		{ name: 'mir' },
		{ name: 'visa' },
		{ name: 'mastercard' },
	];

	return (
		<footer>
			<Container className='max-w-250!'>
				<TransitionView
					index={lastProductIndex}
					animate={isFirstView}
					onAnimationComplete={() => setIsFirstView(false)}
				>
					<div className='h-50 font-bold flex flex-col justify-between bg-black font-sans text-white my-6 p-6 rounded-lg'>
						<div className='items-center'>
							<div className='text-zinc-500 uppercase'>МЕТОДЫ ОПЛАТЫ</div>
							<div className='flex items-center gap-3 mt-3'>
								{Logos.map(({ name }) => (
									<div
										key={name}
										className='flex items-center justify-center bg-white rounded-sm w-13 h-9 p-2'
									>
										<Icon
											name={name}
											className='w-full h-full object-contain'
										/>
									</div>
								))}
							</div>
						</div>
						<div className='flex flex-col gap-3'>
							<hr className='h-px border-t-0 bg-gray-300/25' />
							<h2 className='text-zinc-600 uppercase tracking-tight text-sm'>
								{`© ${new Date().getFullYear()} Ruslan Jafarov`}
							</h2>
						</div>
					</div>
				</TransitionView>
			</Container>
		</footer>
	);
};

export default Footer;
