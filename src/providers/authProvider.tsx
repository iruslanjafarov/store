'use client';

import { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import type { User } from '@supabase/supabase-js';

import createAuthStore from '@/store/auth';
import { createClient } from '@/utils/supabase/client';

type AuthStore = ReturnType<typeof createAuthStore>;

/**
 * Свойства провайдера состояния авторизации.
 *
 * @property {User | null} initialUser - Первоначальные данные пользователя, полученные на сервере.
 * @property {ReactNode} children - Дочерние компоненты провайдера.
 */

interface IAuthProvider {
	initialUser: User | null;
	children: ReactNode;
}

export const AuthContext = createContext<AuthStore | null>(null);

/**
 * Провайдер состояния авторизации.
 *
 * Создаёт Zustand Store с первоначальными данными пользователя,
 * полученными на сервере, и предоставляет его дочерним компонентам
 * через React Context.
 *
 * Подписывается на изменения состояния авторизации Supabase Auth
 * и синхронизирует данные пользователя с Zustand Store.
 *
 * @param {IAuthProvider} props - Свойства провайдера.
 * @param {User | null} props.initialUser - Первоначальные данные пользователя.
 * @param {ReactNode} props.children - Дочерние компоненты провайдера.
 * @returns {JSX.Element} Провайдер состояния авторизации.
 */

const AuthProvider = ({ initialUser, children }: IAuthProvider) => {
	const [store] = useState(() => createAuthStore(initialUser));

	useEffect(() => {
		const supabase = createClient();

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((event, session) => {
			store.getState().setUser(session?.user ?? null);
		});

		return () => {
			subscription.unsubscribe();
		};
	}, [store]);

	return <AuthContext.Provider value={store}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
