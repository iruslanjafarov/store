import { connection } from 'next/server';
import type { ReactNode } from 'react';

import { createServer } from '@/utils/supabase/server';
import AuthProvider from '@/providers/authProvider';


const AuthProviderWrapper = async ({ children }: { children: ReactNode }) => {
	await connection();
  
  const supabase = await createServer();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	return <AuthProvider initialUser={user}>{children}</AuthProvider>;
};

export default AuthProviderWrapper;
