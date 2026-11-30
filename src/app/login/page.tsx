'use client';

import { useForm, SubmitHandler } from 'react-hook-form';

import { signIn, signUp } from '@/utils/supabase/auth';

import { LoginSchema, loginSchema } from '@/schemas/auth';

import { Input } from '@/components/input';
import { Button } from '@/components/button';
import { zodResolver } from '@hookform/resolvers/zod';

/**
 * Форма регистрации и авторизации пользователя.
 *
 * Использует React Hook Form для управления состоянием формы
 * и Zod для валидации введённых данных.
 *
 * @returns {JSX.Element} Компонент формы авторизации.
 */

const Login = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<LoginSchema>({ resolver: zodResolver(loginSchema) });

	const onSubmit: SubmitHandler<LoginSchema> = (data) => {
		signIn(data).then(() => {
			reset();
		});
	};

	return (
		<section className='w-full min-h-[calc(90vh-4rem)] flex flex-col justify-center items-center gap-4'>
			{/* <h1 className='text-3xl underline'>Регистрация</h1> */}
			<form
				onSubmit={handleSubmit(onSubmit)}
				noValidate
				className='flex flex-col gap-5'
			>
				<Input
					label='Почта'
					type='email'
					name='email'
					autoFocus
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
				<Button type='submit'>Продолжить</Button>
			</form>
		</section>
	);
};

export default Login;
