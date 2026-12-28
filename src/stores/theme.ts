import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'

const prefersDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false

const applyTheme = (theme: Theme) =>
  document.documentElement.classList.toggle('dark', theme === 'dark')

export const useThemeStore = create<{ theme: Theme; toggle: () => void }>()(
  persist(
    (set) => ({
      theme: prefersDark() ? 'dark' : 'light',
      toggle: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    }),
    { name: 'theme' },
  ),
)

applyTheme(useThemeStore.getState().theme)
useThemeStore.subscribe((s) => applyTheme(s.theme))
