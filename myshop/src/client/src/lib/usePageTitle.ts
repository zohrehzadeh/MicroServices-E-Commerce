import { useEffect } from 'react'

const BASE_TITLE = 'My Shop — refurbished tech'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · My Shop` : BASE_TITLE
  }, [title])
}
