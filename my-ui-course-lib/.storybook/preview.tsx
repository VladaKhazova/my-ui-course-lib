import type { Preview } from '@storybook/react-vite';
import { LocaleContext, ruRU } from '../src/locale/locale';
import { ThemeContext } from '../src/theme/ThemeContext';
import { themeVars } from '../src/theme/theme.css';

const preview: Preview = {
    parameters: {
        layout: 'centered',
    },

    decorators: [
        (Story, context) => {
            const locale = context.parameters.locale ?? ruRU;

            return (
                <ThemeContext
                    theme={context.parameters.theme ?? 'light'}
                    tokens={context.parameters.tokens}>
                    <LocaleContext.Provider value={locale}>
                        <div
                            dir={locale.dir}
                            lang={locale.locale}
                            style={{
                                padding: 24,
                                background: themeVars.calendarBackground,
                                color: themeVars.calendarColor,
                            }}>
                            <Story />
                        </div>
                    </LocaleContext.Provider>
                </ThemeContext>
            );
        },
    ],
};

export default preview;