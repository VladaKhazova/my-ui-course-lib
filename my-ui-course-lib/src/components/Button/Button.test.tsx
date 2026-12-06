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
});