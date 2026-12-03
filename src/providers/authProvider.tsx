'use client';

import { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import type { User } from '@supabase/supabase-js';

import createAuthStore from '@/store/auth';
import { createClient } from '@/utils/supabase/client';

type AuthStore = ReturnType<typeof createAuthStore>;

interface IAuthProvider {
	initialUser: User | null;
	children: ReactNode;
}

export const AuthContext = createContext<AuthStore | null>(null);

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
