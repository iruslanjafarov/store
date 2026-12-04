import { STORAGE_URL } from './transformLink';

/**
 * Трансформирует имя файла иконки в полный URL для отображения в UI.
 */

export const transformUsersAvatarLink = (thumbnail: string) =>
	`${STORAGE_URL}/users/${thumbnail}`;
