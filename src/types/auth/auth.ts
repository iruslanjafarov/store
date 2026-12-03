import { User } from '@supabase/supabase-js';

// TODO: JSDoc

export interface IAuth {
	user: User | null;
	setUser: (user: User | null) => void;
}
