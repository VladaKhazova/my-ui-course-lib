import type { Meta } from '@storybook/react-vite';
import type { Button } from '../components/Button/Button';
export const buttonDocsCode = `import { Button } from './components/Button/Button';
import { ThemeContext } from './theme/ThemeContext';

export default function App() {
    return (
        <ThemeContext theme="light">
            <Button variant="fill" size="s" onClick={() => alert('Сохранено')}>Сохранить</Button>
        </ThemeContext>
    );
}`;

export const buttonStoryConfig = {
    argTypes: {
        children: {
            name: 'Текст кнопки',
            control: 'text',
            description: 'Содержимое кнопки.',
        },

        as: {
            control: 'select',
            options: ['button', 'a'],
            description: 'HTML-элемент: кнопка или ссылка.',
            table: {
                defaultValue: { summary: 'button' },
            },
        },

        href: {
            control: 'text',
            if: { arg: 'as', eq: 'a' },
            description: 'Адрес ссылки.',
        },

        type: {
            control: 'select',
            options: ['button', 'submit', 'reset'],
            if: { arg: 'as', eq: 'button' },
            description: 'Тип HTML-кнопки.',
            table: {
                defaultValue: { summary: 'button' },
            },
        },

        variant: {
            control: 'select',
            options: ['fill', 'outline', 'text'],
            description: 'Внешний вид кнопки.',
            table: {
                defaultValue: { summary: 'fill' },
            },
        },

        size: {
            control: 'select',
            options: ['s', 'm', 'l'],
            description: 'Размер кнопки.',
            table: {
                defaultValue: { summary: 's' },
            },
        },

        ButtonState: {
            name: 'Состояние',
            control: 'select',
            options: ['default', 'hover', 'active'],
            description: 'Состояние для демонстрации внешнего вида.',
            table: {
                defaultValue: { summary: 'default' },
            },
        },

        disabled: {
            control: 'boolean',
            description: 'Запрещает нажатие.',
            table: {
                defaultValue: { summary: 'false' },
            },
        },

        onClick: {
            control: false,
            description: 'Обработчик нажатия; вызовы видны в Actions.',
            table: {
                type: { summary: '(event) => void' },
            },
        },
    },

    parameters: {
        controls: {
            include: [
                'children',
                'as',
                'href',
                'type',
                'variant',
                'size',
                'ButtonState',
                'disabled',
                'onClick',
            ],
        },

        docs: {
            description: {
                component:
                    'Кнопка или ссылка с тремя вариантами, размерами S/M/L и настройкой через токены темы.',
            },
        },
    },
} satisfies Pick<Meta<typeof Button>, 'argTypes' | 'parameters'>;
