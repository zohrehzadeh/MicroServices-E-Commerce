import { useEffect } from 'react'

const BASE_TITLE = 'My shop — refurbished tech'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · My shop` : BASE_TITLE
  }, [title])
}
