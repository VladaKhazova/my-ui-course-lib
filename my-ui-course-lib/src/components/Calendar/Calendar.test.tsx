import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Calendar } from './Calendar';
import { LocaleContext, ruRU } from '../../locale/locale';

describe('Calendar', () => {
    it('передаёт 15 декабря после перехода с ноября', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();

        render(
            <LocaleContext.Provider value={ruRU}>
                <Calendar
                    value={new Date(2026, 10, 1)}
                    onValueChange={onValueChange}
                />
            </LocaleContext.Provider>,
        );

        expect(screen.getByRole('heading', {name: 'Ноябрь 2026'})).toBeInTheDocument();

        await user.click(screen.getByRole('button', {name: 'Следующий месяц'}));

        expect(screen.getByRole('heading', {name: 'Декабрь 2026'})).toBeInTheDocument();

        expect(onValueChange).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', {name: /15 декабря 2026/}));

        expect(onValueChange).toHaveBeenCalledTimes(1);

        expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 11, 15));
    });
});