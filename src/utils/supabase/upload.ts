import { createClient } from './client';

/**
 * Загружает файл в Supabase Storage.
 *
 * Использует bucket `assets` и запрещает перезапись существующих файлов.
 *
 * @param {File} file - Файл для загрузки.
 * @param {string} pathToUpload - Путь и имя файла внутри bucket.
 * @returns {Promise<void>} Результат выполнения загрузки.
 */

export const uploadFile = async (file: File, pathToUpload: string) => {
	const { error } = await createClient()
		.storage.from('assets')
		.upload(pathToUpload, file, { upsert: true, cacheControl: '0' });

	if (error) {
		throw new Error(error.message);
	}
};
