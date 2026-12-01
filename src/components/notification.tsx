import { toast } from 'react-toastify';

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

	toasts[type](message, {
		position: 'top-right',
		autoClose: 4000,
		hideProgressBar: true,
		closeOnClick: false,
		pauseOnHover: true,
		theme: 'dark',
	});
};
