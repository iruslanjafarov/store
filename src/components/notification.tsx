import { toast } from 'sonner';

/**
 * Интерфейс параметров уведомления.
 *
 * @interface INotification
 * @property {'success' | 'warning' | 'error' | 'default'} type - Тип уведомления.
 * @property {string} [message] - Текст уведомления.
 */

interface INotification {
	type: 'success' | 'warning' | 'error' | 'default';
	message?: string;
}

/**
 * Отображает уведомление выбранного типа.
 *
 * @param {INotification} props - Параметры уведомления.
 * @returns {void}
 */

export const Notification = ({ type = 'default', message }: INotification) => {
	const toasts = {
		success: toast?.success,
		warning: toast?.warning,
		error: toast?.error,
		default: toast,
	};

	toasts[type](message);
};
