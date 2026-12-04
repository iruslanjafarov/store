'use client';

import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { Input } from '@/components/input';
import { useAuthStore } from '@/hooks/store/useAuthStore';
import { ProfileSchema, profileSchema } from '@/schemas/profile';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useEffect } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';

const Profile = () => {
	const { user } = useAuthStore((state) => state);

	const user_metadata = user?.user_metadata;

	const {
		register,
		handleSubmit,
		getValues,
		formState: { errors },
	} = useForm<ProfileSchema>({
		defaultValues: {
			email: user_metadata?.email ?? '',
			first_name: user_metadata?.first_name ?? '',
		},
		resolver: zodResolver(profileSchema),
	});

	useEffect(() => {
		console.log(getValues());
	}, []);

	const onSubmit: SubmitHandler<ProfileSchema> = (data) => {
		console.log(data);
	};

	return (
		<Container className='max-w-250! my-12 flex justify-between w-full'>
			<div className='size-80'>
				<Image
					src={user_metadata?.avatar}
					width={400}
					height={400}
					className='object-cover border border-gray-300 rounded-full'
					alt='avatar'
					loading='eager'
				/>
			</div>
			<form
				onSubmit={handleSubmit(onSubmit, (errors) =>
					console.log('Ошибки валидации:', errors),
				)}
				className='flex flex-col gap-2 text-right'
			>
				<h1 className='text-2xl underline'>Личная информация</h1>
				<div className='flex flex-col gap-8'>
					<Input
						label='Почта'
						type='email'
						name='email'
						register={register}
						errors={'email' in errors ? errors?.email : undefined}
					/>
					<Input
						label='Имя'
						type='text'
						name='first_name'
						autoFocus
						register={register}
						errors={'first_name' in errors ? errors?.first_name : undefined}
					/>
					<Button type='submit'>Сохранить изменения</Button>
				</div>
			</form>
		</Container>
	);
};

export default Profile;
