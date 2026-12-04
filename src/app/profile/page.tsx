'use client';

import { Container } from '@/components/container';
import { useAuthStore } from '@/hooks/store/useAuthStore';
import Image from 'next/image';

const Profile = () => {
	const { user } = useAuthStore((state) => state);

	const user_metadata = user?.user_metadata;

	return (
		<Container className='max-w-62.5'>
			<Image
				src={user_metadata?.avatar}
				width={1000}
				height={1000}
				alt='avatar'
				loading='eager'
			/>
		</Container>
	);
};

export default Profile;
