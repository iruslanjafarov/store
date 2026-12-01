import { ComponentProps } from 'react';

/**
 * Универсальный компонент кнопки.
 *
 * @param {ComponentProps<'button'>} props - Свойства кнопки
 * @returns {JSX.Element} Компонент кнопки
 */

export const Button = ({
	children,
	onClick,
	className,
	...props
}: ComponentProps<'button'>) => {
	return (
		<button
			onClick={onClick}
			className={`py-3 border border-white bg-black text-white cursor-pointer w-full disabled:opacity-50 disabled:pointer-events-none ${className}`}
			{...props}
		>
			{children}
		</button>
	);
};
