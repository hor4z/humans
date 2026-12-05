import { useCallback, useEffect } from 'react'
import { useLocalStorage } from '@hor4z/tools/storage/react'
import { useMediaQuery } from '@hor4z/tools/react'

export type Theme = 'light' | 'dark' | 'system'

/** El tema, con `system` de verdad: si nadie eligió, sigue al sistema operativo mientras cambia, y se sincroniza entre pestañas. Escribe `data-theme` en el `<html>`, que es de donde lo leen los tokens. */
export function useTheme(inicial: Theme = 'system') {
  const [theme, setTheme] = useLocalStorage<Theme>('humans.theme', inicial)
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const resolved: 'light' | 'dark' = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
  }, [resolved])

  const toggle = useCallback(() => {
    setTheme(resolved === 'dark' ? 'light' : 'dark')
  }, [resolved, setTheme])

  return { theme, resolved, setTheme, toggle }
}
