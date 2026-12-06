import type { Meta } from '@storybook/react-vite';
import type { Calendar } from '../components/Calendar/Calendar';
export const calendarDocsCode = `import { useState } from 'react';
import { Calendar } from './components/Calendar/Calendar';
import { LocaleContext, ruRU } from './locale/locale';
import { ThemeContext } from './theme/ThemeContext';

export default function App() {
    const [date, setDate] = useState<Date | null>(
        new Date(2026, 10, 17),
    );

    return (
        <ThemeContext theme="light">
            <LocaleContext.Provider value={ruRU}>
                <Calendar
                    value={date}
                    onValueChange={setDate}
                />

                <p>
                    Выбранная дата:{' '}
                    {date
                        ? date.toLocaleDateString(ruRU.locale)
                        : 'не выбрана'}
                </p>
            </LocaleContext.Provider>
        </ThemeContext>
    );
}`;

export const calendarStoryConfig = {
    argTypes: {
        value: {
            control: false,
            description:
                'Выбранная дата; родитель обновляет её после onValueChange.',
            table: {
                type: { summary: 'Date | null' },
            },
        },

        onValueChange: {
            control: false,
            description:
                'Получает выбранную дату; вызовы видны в Actions.',
            table: {
                type: { summary: '(date: Date) => void' },
            },
        },

        month: {
            control: false,
            description:
                'Показанный месяц; если задан, обновляйте через onMonthChange.',
            table: {
                type: { summary: 'Date' },
            },
        },

        onMonthChange: {
            control: false,
            description:
                'Получает первый день нового показанного месяца.',
            table: {
                type: { summary: '(month: Date) => void' },
            },
        },

        minDate: {
            control: false,
            description:
                'Самая ранняя доступная дата включительно.',
            table: {
                type: { summary: 'Date' },
            },
        },

        maxDate: {
            control: false,
            description:
                'Самая поздняя доступная дата включительно.',
            table: {
                type: { summary: 'Date' },
            },
        },

        isDateDisabled: {
            control: false,
            description:
                'Запрещает выбор даты, если возвращает true.',
            table: {
                type: {
                    summary: '(date: Date) => boolean',
                },
            },
        },

        autoFocus: {
            control: 'boolean',
            description:
                'Переводит фокус на день при открытии календаря.',
            table: {
                defaultValue: { summary: 'false' },
            },
        },
    },

    parameters: {
        controls: {
            include: [
                'value',
                'onValueChange',
                'month',
                'onMonthChange',
                'minDate',
                'maxDate',
                'isDateDisabled',
                'autoFocus',
            ],
        },

        docs: {
            description: {
                component:
                    'Календарь выбора одной даты с локалями ru-RU, en-US, ar-EG и светлой/тёмной темами. Перелистывание не меняет выбранную дату.',
            },
        },
    },
} satisfies Pick<Meta<typeof Calendar>, 'argTypes' | 'parameters'>;
