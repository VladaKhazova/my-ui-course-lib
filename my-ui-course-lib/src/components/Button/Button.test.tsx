import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
    it('вызывает onClick после нажатия', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Button onClick={onClick}>Сохранить</Button>,
        );

        const button = screen.getByRole('button', { name: 'Сохранить' });
        expect(button.tagName).toBe('BUTTON');
        await user.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('не вызывает onClick, если кнопка отключена', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Button disabled onClick={onClick}>Сохранить</Button>,
        );

        const button = screen.getByRole('button', { name: 'Сохранить' });
        await user.click(button);
        expect(button).toBeDisabled();
        expect(onClick).not.toHaveBeenCalled();
    });

    it('обновляет текст при изменении children', () => {
        const { rerender } = render(
            <Button>Сохранить</Button>,
        );

        expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument();

        rerender(
            <Button>Продолжить</Button>,
        );

        expect(screen.getByRole('button', { name: 'Продолжить' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Сохранить' })).not.toBeInTheDocument();
    });

    it('при as="a" создаёт ссылку и вызывает onClick', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Button as="a" href="#details" onClick={onClick}>Подробнее</Button>,
        );

        const link = screen.getByRole('link', { name: 'Подробнее' });
        expect(link.tagName).toBe('A');
        expect(link).toHaveAttribute('href', '#details');

        await user.click(link);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('отключает ссылку и не вызывает onClick', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Button as="a" href="#details" disabled onClick={onClick}>Подробнее</Button>,
        );

        const link = screen.getByRole('link', { name: 'Подробнее' });
        expect(link).toHaveAttribute('aria-disabled', 'true');
        expect(link).not.toHaveAttribute('href');
        expect(link).toHaveAttribute('tabindex', '-1');

        await user.click(link);
        expect(onClick).not.toHaveBeenCalled();
    });
});