'use client';

import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { createClient } from '@/utils/supabase/client';
import { uploadFile } from '@/utils/supabase/upload';
import { transformUsersAvatarLink } from '@/utils/supabase/transform/transformUsersAvatarLink';

import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/hooks/store/useAuthStore';

import { ProfileSchema, profileSchema } from '@/schemas/profile';

import { Notification } from '@/components/notification';
import { Container } from '@/components/container';
import { Spinner } from '@/components/spinner';
import { Avatar } from '@/components/profile/avatar';
import { Input } from '@/components/input';
import { Button } from '@/components/button';

/**
 * Страница профиля пользователя.
 *
 * Отображает аватар, адрес электронной почты и имя пользователя.
 * Позволяет редактировать личные данные с помощью React Hook Form
 * и Zod, а также обновлять их через Supabase Auth.
 *
 * При успешном изменении электронной почты отправляет уведомление
 * о необходимости её подтверждения.
 *
 * @returns {JSX.Element} Страница профиля пользователя.
 */

const Profile = () => {
	const user = useAuthStore((state) => state.user);

	const [loading, setLoading] = useState<boolean>(false);

	const user_metadata = user?.user_metadata;

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ProfileSchema>({
		defaultValues: {
			email: user?.email ?? '',
			first_name: user_metadata?.first_name ?? '',
		},
		resolver: zodResolver(profileSchema),
	});

	const onSubmit: SubmitHandler<ProfileSchema> = async (formData) => {
		const { data, error } = await createClient().auth.updateUser({
			email: formData.email,
			data: { first_name: formData.first_name },
		});

		if (error) {
			Notification({
				type: 'error',
				message: error.message,
			});

			return;
		}

		if (data.user.new_email) {
			Notification({
				type: 'success',
				message:
					'Письмо отправлено! Подтвердите новый адрес электронной почты.',
			});

			return;
		}

		Notification({
			type: 'success',
			message: 'Данные профиля успешно обновлены!',
		});
	};

	const updateUserAvatar = async (avatar: File) => {
		setLoading(true);

		try {
			const extension = avatar.name.slice(avatar.name.lastIndexOf('.'));

			await uploadFile(avatar, `/users/${user?.id}/avatar${extension}`);

			const { error } = await createClient().auth.updateUser({
				data: {
					avatar: `${transformUsersAvatarLink(`avatar${extension}`, user?.id)}?t=${Date.now()}`,
				},
			});

			if (error) {
				throw new Error(error.message);
			}

			Notification({
				type: 'success',
				message: 'Аватар был успешно изменен!',
			});
		} catch (error) {
			if (error instanceof Error) {
				Notification({
					type: 'error',
					message:
						'Произошла ошибка изменения аватара! Обратитесь в поддержку.',
				});
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container className='max-w-250! my-12 flex justify-between w-full'>
			<div className='size-80 flex flex-col gap-2 border border-gray-300 rounded-full'>
				{user_metadata?.avatar &&
					(loading ? (
						<div className='flex w-full h-full justify-center items-center'>
							<Spinner />
						</div>
					) : (
						<Avatar
							src={user_metadata.avatar}
							onChange={(avatar) => {
								updateUserAvatar(avatar);
							}}
						/>
					))}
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
					<Button
						type='submit'
						className='disabled:opacity-50 disabled:cursor-not-allowed!'
						disabled={isSubmitting}
					>
						Сохранить изменения
					</Button>
				</div>
			</form>
		</Container>
	);
};

export default Profile;
