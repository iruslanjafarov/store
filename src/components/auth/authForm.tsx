'use client';

import Link from 'next/link';
import { useRouter } from 'nextjs-toploader/app';
import { useState } from 'react';

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { signIn, signUp } from '@/utils/supabase/auth';
import { transformUsersAvatarLink } from '@/utils/supabase/transform/transformUsersAvatarLink';

import { signUpSchema, signInSchema } from '@/schemas/auth';
import type { SignUpSchema, SignInSchema } from '@/schemas/auth';

import { Notification } from '@/components/notification';
import { Input } from '@/components/input';
import { Button } from '@/components/button';

/**
 * Форма регистрации и авторизации пользователя.
 *
 * Использует React Hook Form для управления состоянием формы
 * и Zod для валидации введённых данных.
 *
 * @param {Object} props - Свойства компонента.
 * @param {'signUp' | 'signIn'} props.method - Тип операции.
 *
 * @returns {JSX.Element} Форма авторизации или регистрации.
 */

const AuthForm = ({ method }: { method: 'signUp' | 'signIn' }) => {
	const router = useRouter();

	const [loading, setLoading] = useState(false);

	const isSignUp = method === 'signUp';
	const isSignIn = method === 'signIn';

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<SignUpSchema | SignInSchema>({
		resolver: zodResolver(isSignUp ? signUpSchema : signInSchema),
	});

	const onSubmit: SubmitHandler<SignUpSchema | SignInSchema> = async (data) => {
		try {
			setLoading(true);

			if (isSignUp) {
				await signUp({
					email: data.email,
					password: data.password,
					options: {
						data: {
							first_name: 'name' in data ? data.name : '',
							avatar: transformUsersAvatarLink('avatar.png'),
						},
					},
				});
			} else {
				await signIn({
					email: data.email,
					password: data.password,
				});
			}

			Notification({ type: 'success', message: 'Успешно вошли в аккаунт!' });

			reset();

			router.replace('/');
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<section className='w-full min-h-[calc(90vh-4rem)] flex flex-col justify-center items-center gap-4'>
			<h1 className='text-3xl underline'>
				{isSignUp ? 'Регистрация' : 'Авторизация'}
			</h1>
			<form
				onSubmit={handleSubmit(onSubmit, (errors) =>
					console.log('Ошибки валидации:', errors),
				)}
				noValidate
				className='flex flex-col gap-5'
			>
				{isSignUp && (
					<Input
						label='Имя'
						type='text'
						name='name'
						autoFocus
						placeholder='Иван Иванов'
						register={register}
						errors={'name' in errors ? errors?.name : undefined}
					/>
				)}
				<Input
					label='Почта'
					type='email'
					name='email'
					autoFocus={isSignIn}
					placeholder='example@example.com'
					register={register}
					errors={errors?.email}
				/>
				<Input
					label='Пароль'
					type='password'
					name='password'
					placeholder='Пароль'
					register={register}
					errors={errors?.password}
				/>
				{isSignIn && (
					<div className='text-gray-500'>
						Нет аккаунта?{' '}
						<Link href='/sign-up' className='underline'>
							Зарегистрироваться
						</Link>
					</div>
				)}
				<Button type='submit' disabled={loading}>
					{!loading ? 'Продолжить' : 'Загрузка'}
				</Button>
			</form>
		</section>
	);
};

export default AuthForm;
