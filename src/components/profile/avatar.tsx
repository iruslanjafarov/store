'use client';

import Image from 'next/image';
import { ChangeEvent } from 'react';

/**
 * Свойства компонента Avatar.
 *
 * @property {string} src - URL изображения аватара.
 * @property {(file: File) => void} onChange - Обработчик выбора нового изображения.
 */

interface AvatarProps {
	src: string;
	onChange: (file: File) => void;
}

/**
 * Компонент аватара пользователя.
 *
 * Отображает фотографию пользователя и позволяет выбрать новое изображение.
 *
 * @param {AvatarProps} props - Свойства компонента.
 * @returns {JSX.Element} Компонент аватара.
 */

export const Avatar = ({ src, onChange }: AvatarProps) => {
	const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
		const file = event.target.files?.[0];

		if (!file) return;

		onChange(file);
	};

	return (
		<label className='group relative block size-80 cursor-pointer overflow-hidden rounded-full'>
			<Image
				src={src}
				width={400}
				height={400}
				alt='Аватар пользователя'
				loading='eager'
				className='size-full rounded-full object-cover transition-all duration-300 group-hover:opacity-40'
			/>
			<div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
				Изменить фото
			</div>
			<input
				type='file'
				accept='image/*'
				className='sr-only'
				onChange={handleChange}
			/>
		</label>
	);
};
