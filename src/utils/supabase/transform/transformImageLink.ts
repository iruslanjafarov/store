import { STORAGE_URL } from './transformLink';

/**
 * Трансформирует имя файла иконки в полный URL для отображения в UI.
 */

export const transformImageLink = (icon: string) => `${STORAGE_URL}/products/${icon}`;
