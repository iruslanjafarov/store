import { useEffect, useState } from 'react';

import { createClient as supabase } from '@/utils/supabase/client';

import useStore from '@/store/store';

/**
 * Кастомный хук для загрузки категорий.
 * Предоставляет данные и состояние загрузки для списка категорий.
 *
 * @returns Объект с полем `loading`, указывающим на процесс загрузки.
 */

export const useCategories = () => {
	const [loading, setLoading] = useState<boolean>(true);

	const setCategories = useStore((state) => state.setCategories);

	useEffect(() => {
		const fetchData = async () => {
			const { data: categories, error } = await supabase()
				.from('categories')
				.select('*')
				.order('id');

			if (error) {
				console.error(error);
			} else {
				setCategories(categories);
			}

			setLoading(false);
		};

		fetchData();
	}, [setCategories]);

	return { loading };
};
