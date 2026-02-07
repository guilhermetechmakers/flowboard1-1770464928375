const STORAGE_KEY = 'flowboard-sidebar-collapsed'

export function useSidebarState() {
  const getStored = (): boolean => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  }

  const setStored = (value: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, String(value))
    } catch {
      // ignore
    }
  }

  return { getStored, setStored }
}
