import { useEffect } from 'react'

// closes a <details> dropdown when the user clicks outside it or presses Esc
export function useDismiss(ref) {
  useEffect(() => {
    const close = (e) => {
      const el = ref.current
      if (!el?.open) return
      if (e.type === 'keydown' ? e.key === 'Escape' : !el.contains(e.target)) el.open = false
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [ref])
}