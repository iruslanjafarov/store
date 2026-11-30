import { ComponentProps } from 'react';

import {
	FieldValues,
	Path,
	UseFormRegister,
	FieldError,
} from 'react-hook-form';

import { Field, Label, Input as InputComponent } from '@headlessui/react';

/**
 * Пропсы универсального компонента Input.
 *
 * @template T - Тип данных формы.
 * @property {string} [label] - Подпись поля ввода.
 * @property {Path<T>} name - Имя поля, соответствующее ключу формы.
 * @property {UseFormRegister<T>} register - Функция регистрации поля в React Hook Form.
 * @property {FieldError} [errors] - Ошибка валидации поля.
 */

interface IInput<T extends FieldValues> extends ComponentProps<'input'> {
	label?: string;
	name: Path<T>;
	register: UseFormRegister<T>;
	errors?: FieldError;
}

/**
 * Универсальный компонент поля ввода с интеграцией React Hook Form.
 *
 * Поддерживает стандартные HTML-атрибуты input, отображение подписи
 * и визуальную индикацию ошибок валидации.
 *
 * @template T - Тип данных формы.
 * @param {IInput<T>} props - Свойства компонента.
 * @returns {JSX.Element} Компонент поля ввода.
 */

export const Input = <T extends FieldValues>({
	label,
	type,
	name,
	autoComplete = 'on',
	className,
	placeholder,
	register,
	errors,
	...props
}: IInput<T>) => {
	return (
		<Field className='flex flex-col gap-1'>
			{label && (
				<Label className={`ml-4 ${errors ? 'text-red-500' : null}`}>
					{label}
				</Label>
			)}
			<InputComponent
				type={type}
				id={name}
				autoComplete={autoComplete}
				className={`w-110 px-5 py-3 rounded-full bg-white/30 border ${errors ? 'border-red-500' : 'border-white/20'} backdrop-blur-xs shadow-[0_0_8px_rgba(0,0,0,0.12)] ${className}`}
				placeholder={placeholder}
				{...register(name)}
				{...props}
			/>
			{errors && <span className='ml-4 text-red-500'>{errors?.message}</span>}
		</Field>
	);
};
