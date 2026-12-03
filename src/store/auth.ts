import { createStore } from 'zustand/vanilla';

import type { User } from '@supabase/supabase-js';
import type { IAuth } from '@/types/auth/auth';

// TODO: JSDoc

const createAuthStore = (initialUser: User | null) =>
	createStore<IAuth>((set) => ({
		user: initialUser,

		setUser: (user: User | null) => set({ user }),
	}));

export default createAuthStore;
