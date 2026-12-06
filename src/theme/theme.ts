export const THEME_BLACK_CLASS = 'theme-black'

export type ThemeRoot = {
  classList: {
    toggle(token: string): boolean
    contains(token: string): boolean
  }
}

/** Toggle dark theme on a root element. Returns whether black theme is now active. */
export function toggleThemeBlack(root: ThemeRoot = document.body): boolean {
  root.classList.toggle(THEME_BLACK_CLASS)
  return root.classList.contains(THEME_BLACK_CLASS)
}

export function isThemeBlack(root: ThemeRoot = document.body): boolean {
  return root.classList.contains(THEME_BLACK_CLASS)
}