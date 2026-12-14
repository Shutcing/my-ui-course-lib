import '@fontsource-variable/inter/wght.css'
import type { Preview } from '@storybook/react-vite'
import { LocaleContext, arEG, enUS, ruRU } from '../library/src/locale'
import type { Locale } from '../library/src/locale'
import { ThemeProvider } from '../library/src/theme'
import type { ThemeMode } from '../library/src/theme'
import { StoryStage } from './StoryStage'
import './preview.css'

const LOCALES: Record<string, Locale> = {
  ru: ruRU,
  en: enUS,
  ar: arEG,
}

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'ru',
  },
  globalTypes: {
    theme: {
      description: 'Цветовая тема интерфейса',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Локаль компонентов',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'ru', title: 'ru-RU' },
          { value: 'en', title: 'en-US' },
          { value: 'ar', title: 'ar-EG' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const themeMode: ThemeMode = context.globals.theme === 'dark' ? 'dark' : 'light'
      const localeCode = typeof context.globals.locale === 'string' ? context.globals.locale : 'ru'
      const activeLocale = LOCALES[localeCode] ?? ruRU

      return (
        <ThemeProvider theme={themeMode}>
          <LocaleContext value={activeLocale}>
            <StoryStage theme={themeMode} direction={activeLocale.dir}>
              <Story />
            </StoryStage>
          </LocaleContext>
        </ThemeProvider>
      )
    },
  ],
}

export default preview
