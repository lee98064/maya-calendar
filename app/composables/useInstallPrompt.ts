interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export const useInstallPrompt = () => {
  const installEvent = shallowRef<BeforeInstallPromptEvent | null>(null)
  const canInstall = computed(() => installEvent.value !== null)

  const handleInstallPrompt = (event: Event): void => {
    event.preventDefault()
    installEvent.value = event as BeforeInstallPromptEvent
  }

  const clearInstallPrompt = (): void => {
    installEvent.value = null
  }

  const install = async (): Promise<void> => {
    const event = installEvent.value
    if (!event) return

    await event.prompt()
    await event.userChoice
    installEvent.value = null
  }

  onMounted(() => {
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', clearInstallPrompt)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
    window.removeEventListener('appinstalled', clearInstallPrompt)
  })

  return { canInstall, install }
}

