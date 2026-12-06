import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Calendar } from '../components/Calendar/Calendar';
import { arEG, enUS } from '../locale/locale';
import { CalendarExample } from './CalendarExample';
import {calendarDocsCode, calendarStoryConfig,} from './Calendar.storyConfig';

const meta = {
    ...calendarStoryConfig,
    title: 'Components/Calendar',
    component: Calendar,
    tags: ['autodocs'],

    args: {
        value: new Date(2026, 10, 17),
        onValueChange: fn(),
        onMonthChange: fn(),
        autoFocus: false,
    },

    render: (args) => <CalendarExample {...args} />,
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
    parameters: {
        docs: {
            source: {
                code: calendarDocsCode,
                language: 'tsx',
                type: 'code',
            },
        },
    },
};

export const English: Story = {
    parameters: {
        locale: enUS,
    },
};

export const Arabic: Story = {
    parameters: {
        locale: arEG,
    },
};

export const Dark: Story = {
    parameters: {
        theme: 'dark',
    },
};
