'use client';

import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

import type { User } from '@supabase/supabase-js';

import createAuthStore from '@/store/auth';

type AuthStore = ReturnType<typeof createAuthStore>;

interface IAuthProvider {
	initialUser: User | null;
	children: ReactNode;
}

export const AuthContext = createContext<AuthStore | null>(null);

const AuthProvider = ({ initialUser, children }: IAuthProvider) => {
	const [store] = useState(() => createAuthStore(initialUser));

	return <AuthContext.Provider value={store}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
