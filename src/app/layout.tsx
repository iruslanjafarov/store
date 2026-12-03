import type { Metadata } from 'next';
import { Roboto_Flex } from 'next/font/google';
import { Suspense } from 'react';

import NextTopLoader from 'nextjs-toploader';
import { ToastContainer } from 'react-toastify';

import { createServer } from '@/utils/supabase/server';
import AuthProvider from '@/providers/authProvider';

import Header from '@/sections/header';
import Footer from '@/sections/footer';

import '@/styles/style.css';

/**
 * Метаданные приложения для поисковых систем и браузера.
 */

export const metadata: Metadata = {
	title: {
		default: 'Jafarov — Интернет-магазин',
		template: '%s | Jafarov',
	},
	description:
		'Jafarov — современный интернет-магазин с тщательно подобранным ассортиментом товаров. Удобный поиск, приятные цены и комфортные покупки онлайн.',
	keywords: [
		'Jafarov',
		'интернет-магазин',
		'онлайн-покупки',
		'каталог товаров',
	],
};

const robotoMono = Roboto_Flex({ subsets: ['latin'] });

/**
 * Корневой layout приложения.
 *
 * Определяет общую структуру страниц, подключает глобальные стили,
 * шрифты и компоненты, используемые на всех страницах.
 *
 * @param {LayoutProps<'/'>} props - Свойства корневого layout.
 * @returns {JSX.Element} Корневой layout приложения.
 */

const RootLayout = async ({ children }: LayoutProps<'/'>) => {
	const server = await createServer();

	const {
		data: { user },
	} = await server?.auth?.getUser();

	return (
		<html lang='ru' className={`${robotoMono?.className} h-full antialiased`}>
			<body className='min-h-screen flex flex-col'>
				<NextTopLoader color='#1C1C1C' showSpinner={false} />
				<ToastContainer />
				<AuthProvider initialUser={user}>
					<Suspense>
						<Header />
					</Suspense>
					<main className='flex-1'>{children}</main>
					<Suspense>
						<Footer />
					</Suspense>
				</AuthProvider>
			</body>
		</html>
	);
};

export default RootLayout;
