import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from '../components/Button/Button';
import { blueButtonTokens, berryButtonTokens,} from '../examples/buttonThemeTokens';
import {buttonDocsCode, buttonStoryConfig,} from './Button.storyConfig';

const meta = {
    ...buttonStoryConfig,
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],

    args: {
        as: 'button',
        children: 'Сохранить',
        variant: 'fill',
        size: 's',
        disabled: false,
        onClick: fn(),
    },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        docs: {
            source: {
                code: buttonDocsCode,
                language: 'tsx',
                type: 'code',
            },
        },
    },
};

export const Outline: Story = {
    args: {
        variant: 'outline',
    },
};

export const Text: Story = {
    args: {
        variant: 'text',
        children: 'Подробнее',
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
    },
};

export const CustomPadding: Story = {
    args: {
        children: 'Подтюненная кнопка',
    },
    parameters: {
        tokens: {
            buttonSmallPaddingX: '24px',
        },
    },
};

export const Blue: Story = {
    parameters: {
        tokens: blueButtonTokens,
    },
};

export const Berry: Story = {
    parameters: {
        tokens: berryButtonTokens,
    },
};

export const Dark: Story = {
    parameters: {
        theme: 'dark',
    },
};
