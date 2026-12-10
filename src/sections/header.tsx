'use client';

import { useRouter } from 'nextjs-toploader/app';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import { useAuthStore } from '@/hooks/store/useAuthStore';
import { signOut } from '@/utils/supabase/auth';

import { Container } from '@/components/container';
import { Icon } from '@/components/icon';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';

/**
 * Шапка.
 *
 * Содержит название и навигационные иконки
 *
 * @returns {JSX.Element} Компонент шапки сайта.
 */

const Header = () => {
	const router = useRouter();
	const pathname = usePathname();

	const user = useAuthStore((state) => state.user);

	const handleSignOut = async () => {
		await signOut({ pathname, router });
	};

	return (
		<header className='sticky top-4 z-50'>
			<Container className='max-w-250!'>
				<div className='flex justify-between items-center px-5 py-3 rounded-full bg-white/30 border border-white/20 backdrop-blur-xs shadow-[0_0_25px_rgba(0,0,0,0.12)]'>
					<Link href='/'>
						<h1 className='text-xl font-bold tracking-tighter'>Jafarov</h1>
					</Link>
					<div className='flex items-center gap-2'>
						<Icon name='bag' className='size-6 cursor-not-allowed' />
						{/* <Link href='/cart'>
							<Icon name='bag' className='size-6 cursor-pointer' />
						</Link> */}
						<Menu>
							<MenuButton
								onClick={() => {
									if (!user) router.push('/sign-in');
								}}
							>
								<Icon name='user' className='size-6 cursor-pointer' />
							</MenuButton>
							{user && (
								<MenuItems
									anchor='bottom end'
									transition
									className='w-48 p-2 mt-6 origin-top-right rounded-2xl border border-white/30 bg-white shadow-[0_0_25px_rgba(0,0,0,0.12)] outline-none transition duration-200 ease-out data-closed:scale-95 data-closed:opacity-0 z-10'
								>
									<MenuItem>
										<Link
											href='/profile'
											className='flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 data-focus:bg-gray-200'
										>
											Профиль
										</Link>
									</MenuItem>
									<MenuItem>
										<button
											onClick={handleSignOut}
											className='w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors duration-200 data-focus:bg-gray-200'
										>
											Выйти
										</button>
									</MenuItem>
								</MenuItems>
							)}
						</Menu>
					</div>
				</div>
			</Container>
		</header>
	);
};

export default Header;
