import { describe, expect, it } from 'vitest';
import { getCalendarWeeks } from './calendar.utils';

describe('getCalendarWeeks', () => {
    it('строит обычный февраль из 28 последовательных дат', () => {
        const weeks = getCalendarWeeks(new Date(2025, 1, 1), 1);
        const days = weeks.flat().filter((d) => d !== null);

        expect(days).toEqual(
            Array.from(
                { length: 28 },
                (_, index) => new Date(2025, 1, index + 1),
            ),
        );

        expect(weeks).toHaveLength(5);
        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });

    it('строит високосный февраль из 29 последовательных дат', () => {
        const weeks = getCalendarWeeks(new Date(2024, 1, 1), 1);
        const days = weeks.flat().filter((d) => d !== null);

        expect(days).toEqual(
            Array.from(
                { length: 29 },
                (_, index) => new Date(2024, 1, index + 1),
            ),
        );

        expect(weeks).toHaveLength(5);
        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });

    it('оставляет пустые клетки в начале и конце ноября', () => {
        const weeks = getCalendarWeeks(new Date(2026, 10, 1), 1);

        expect(weeks).toHaveLength(6);
        expect(weeks[0]).toEqual([
            null, null, null, null, null, null, new Date(2026, 10, 1),
        ]);

        expect(weeks[5]).toEqual([
            new Date(2026, 10, 30), null, null, null, null, null, null,
        ]);

        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });

    it('строит апрель из 30 последовательных дат', () => {
        const weeks = getCalendarWeeks(new Date(2026, 3, 1), 1);
        const days = weeks.flat().filter((d) => d !== null);

        expect(days).toEqual(
            Array.from(
                { length: 30 },
                (_, index) => new Date(2026, 3, index + 1),
            ),
        );

        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });

    it('строит январь из 31 последовательной даты', () => {
        const weeks = getCalendarWeeks(new Date(2026, 0, 1), 1);
        const days = weeks.flat().filter((d) => d !== null);

        expect(days).toEqual(
            Array.from(
                { length: 31 },
                (_, index) => new Date(2026, 0, index + 1),
            ),
        );

        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });

    it('учитывает начало недели с воскресенья', () => {
        const weeks = getCalendarWeeks(new Date(2026, 10, 1), 0);

        expect(weeks[0]).toEqual([
            new Date(2026, 10, 1), new Date(2026, 10, 2),
            new Date(2026, 10, 3), new Date(2026, 10, 4),
            new Date(2026, 10, 5), new Date(2026, 10, 6),
            new Date(2026, 10, 7),
        ]);

        for (const week of weeks) {
            expect(week).toHaveLength(7);
        }
    });
});