import Bag from '@/assets/icons/bag.svg';
import User from '@/assets/icons/user.svg';
import Check from '@/assets/icons/check.svg';
import Plus from '@/assets/icons/plus.svg';
import Minus from '@/assets/icons/minus.svg';
import Trash from '@/assets/icons/trash.svg';

import AppleLogo from '@/assets/footer/apple.svg';
import GooglePayLogo from '@/assets/footer/google.svg';
import MirLogo from '@/assets/footer/mir.svg';
import VisaLogo from '@/assets/footer/visa.svg';
import MasterCardLogo from '@/assets/footer/mastercard.svg';

const icons = {
	bag: Bag,
	user: User,
	check: Check,
	plus: Plus,
	minus: Minus,
	trash: Trash,
	apple: AppleLogo,
	google: GooglePayLogo,
	mir: MirLogo,
	visa: VisaLogo,
	mastercard: MasterCardLogo,
};

/**
 * Свойства компонента Icon.
 *
 * @property {'bag' | 'user' | 'check' | 'plus' | 'minus' | 'trash' | 'apple' | 'google' | 'mir' | 'visa' | 'mastercard'} name - Название иконки.
 * @property {() => void} [onClick] - Обработчик нажатия на иконку.
 * @property {string} [className] - Дополнительные CSS-классы.
 */

interface IconProps {
	name: keyof typeof icons;
	onClick?: () => void;
	className?: string;
}

/**
 * Универсальный компонент для отображения SVG-иконок.
 *
 * @param {IconProps} props - Свойства компонента.
 * @returns {JSX.Element} Компонент иконки.
 */

export const Icon = ({ name, onClick, className }: IconProps) => {
	const Icon = icons[name];

	return <Icon onClick={onClick} className={className} />;
};
