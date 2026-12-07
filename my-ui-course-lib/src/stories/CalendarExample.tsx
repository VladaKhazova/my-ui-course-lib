import { useState } from 'react';
import { Calendar } from '../components/Calendar/Calendar';
import type { CalendarProps } from '../components/Calendar/Calendar.types';
import { formatSelectedDate } from '../components/Calendar/calendar.utils';
import { useLocale } from '../locale/locale';

export function CalendarExample(args: CalendarProps) {
    const [value, setValue] = useState<Date | null>(args.value);
    const locale = useLocale();

    function handleValueChange(date: Date) {
        setValue(date);
        args.onValueChange(date);
    }

    return (
        <div>
            <Calendar
                {...args}
                value={value}
                onValueChange={handleValueChange}
            />

            <p aria-live="polite">
                Выбранная дата:{' '}
                {value
                    ? formatSelectedDate(value, locale.locale)
                    : 'не выбрана'}
            </p>
        </div>
    );
}