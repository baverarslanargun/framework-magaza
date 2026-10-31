import { useUiStore } from '~/stores/ui'

export function useToast() {
  const ui = useUiStore()
  return (message: string) => {
    ui.message = message
  }
}
