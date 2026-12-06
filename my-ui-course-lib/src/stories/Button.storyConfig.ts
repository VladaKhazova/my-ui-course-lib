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
            control: 'text',
            description: 'Содержимое кнопки.',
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
                'variant',
                'size',
                'disabled',
                'onClick',
            ],
        },

        docs: {
            description: {
                component:
                    'Кнопка с тремя вариантами, размерами S/M/L и настройкой через токены темы.',
            },
        },
    },
} satisfies Pick<Meta<typeof Button>, 'argTypes' | 'parameters'>;
