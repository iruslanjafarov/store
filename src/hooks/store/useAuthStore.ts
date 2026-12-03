import { useContext } from 'react';

import { AuthContext } from '@/providers/authProvider';
import { useStore } from 'zustand';

import type { IAuth } from '@/types/auth/auth';

// TODO: JSDoc

export const useAuthStore = <T>(selector: (state: IAuth) => T): T => {
	const store = useContext(AuthContext);

	if (!store) {
		throw new Error('Error with get store!');
	}

	return useStore(store, selector);
};
