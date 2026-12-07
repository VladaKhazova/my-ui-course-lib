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
        type: 'button',
        variant: 'fill',
        size: 's',
        ButtonState: 'default',
        disabled: false,
        onClick: fn(),
    },

    render: (args) => {
        const common = {
            children: args.children,
            variant: args.variant,
            size: args.size,
            ButtonState: args.ButtonState,
            disabled: args.disabled,
        };

        return args.as === 'a'
            ? (
                <Button
                    {...common}
                    as="a"
                    href={args.href ?? '#details'}
                    onClick={(event) => {
                        event.preventDefault();
                        args.onClick?.(event);
                    }}
                />
            )
            : (
                <Button
                    {...common}
                    as="button"
                    type={args.type ?? 'button'}
                    onClick={args.onClick}
                />
            );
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

export const Link: Story = {
    args: {
        as: 'a',
        children: 'Подробнее',
        href: '#details',
    },
};

export const DisabledLink: Story = {
    args: {
        as: 'a',
        children: 'Подробнее',
        href: '#details',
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
