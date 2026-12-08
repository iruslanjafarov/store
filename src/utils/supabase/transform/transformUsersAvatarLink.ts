import { STORAGE_URL } from './transformLink';

/**
 * Трансформирует имя файла иконки в полный URL для отображения в UI.
 */

export const transformUsersAvatarLink = (thumbnail: string, id?: string) => {
	if (id) {
		return `${STORAGE_URL}/users/${id}/${thumbnail}`;
	}

	return `${STORAGE_URL}/users/${thumbnail}`;
};
